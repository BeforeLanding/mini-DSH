import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createHarness } from '../src/app/create-harness.js'
import { contentHash } from '../src/core/content-hash.js'
import type { ChatRequest, ChatResponse } from '../src/core/contracts.js'
import { JsonlStore } from '../src/core/event-store.js'
import { inspectSession } from '../src/core/session-inspect.js'
import type { PlanInput } from '../src/orchestration/contracts.js'
import { crashAt } from '../src/orchestration/faults.js'
import { commitAll, git, headCommit, isAncestor, stageAll, statusPorcelain } from '../src/orchestration/git.js'
import { loadOrchestration } from '../src/orchestration/inspect.js'
import { orchestrate, resumeOrchestrate } from '../src/orchestration/orchestrator.js'
import { validatePlan } from '../src/orchestration/plan.js'
import type { WorkerDependency } from '../src/orchestration/worker.js'
import { hasValidVerdict } from './eval-trials.js'
import { evaluateOrchestrationFixture, fixturePlan, materializeOrchestrationFixture, materializeWeakFixture, orchestrationFixtures } from './orchestration-fixtures.js'

export const offlineControlsProtocol = 'orchestration-offline-controls-v1'
type ControlEvidence = Record<string, unknown>
interface ControlCase { id: string; run(directory: string): Promise<ControlEvidence> }
type ControlResult = { id: string } & ({ passed: true; evidence: ControlEvidence } | { passed: false; error: string })
const usage = { inputTokens: 100, outputTokens: 10, totalTokens: 110, source: 'provider' as const, uncertain: false }
const writeResponse = (file: string, content: string): ChatResponse => ({
  usage, toolCalls: [{ id: 'write', name: 'write_file', arguments: { path: file, content } }],
})
const workerReport = (summary: string): ChatResponse => ({
  usage, content: ['```json', JSON.stringify({ status: 'done', summary }), '```'].join('\n'),
})
const assignment = (request: ChatRequest) => {
  const message = request.messages?.find(message => message.role === 'user')
  assert.equal(typeof message?.content, 'string')
  return message!.content as string
}
const toolResults = (request: ChatRequest) => (request.messages ?? []).filter(message => message.role === 'tool')

async function runSingleControl(directory: string, goal: string, adapter: ReturnType<typeof scripted>, delegation: 'off' | 'read-only') {
  const workspace = path.join(directory, 'repo')
  const harness = await createHarness({
    workspace, profile: 'coding', adapter, autoApprove: true, contextLayout: 'frozen', runtimeClockMode: 'frozen',
    delegation: { mode: delegation, directory: path.join(directory, 'teams') },
  })
  try {
    const session = harness.root.sessions.create({ workspace })
    const store = await JsonlStore.open(path.join(directory, 'sessions'), session.id)
    harness.root.sessions.attachStore(session.id, store)
    const agent = harness.root.agents.create({ sessionId: session.id, model: 'scripted/controls', loop: harness.root.agentLoop })
    const answer = await agent.send(goal)
    await harness.root.sessions.flush(session.id)
    const inspection = await inspectSession(path.join(store.directory, 'events.jsonl'), { delegation: {} })
    assert.equal(inspection.integrity.complete, true, JSON.stringify(inspection.integrity))
    assert.equal(inspection.latestRun?.status, 'completed')
    assert.ok(inspection.delegation)
    return { answer, observation: inspection.delegation, events: await store.read() }
  } finally {
    await harness.root.sessions.close()
    await harness.dispose()
  }
}

function scripted(chat: (request: ChatRequest) => ChatResponse | Promise<ChatResponse>) {
  let requests = 0
  return {
    provider: 'scripted', model: 'controls', capabilities: { controls: { contextWindowTokens: 100_000 } },
    requests: () => requests,
    async chat(request: ChatRequest) { requests++; return chat(request) },
  }
}

async function writeFiles(directory: string, files: Record<string, string>) {
  for (const [file, content] of Object.entries(files)) {
    const target = path.join(directory, file)
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.writeFile(target, content)
  }
}

async function initializeRepository(repository: string) {
  await git(repository, ['init', '--quiet'])
  await git(repository, ['config', 'core.autocrlf', 'false'])
  await stageAll(repository)
  return commitAll(repository, 'initial offline fixture')
}

async function overlapControl(directory: string) {
  const repository = path.join(directory, 'repo')
  await writeFiles(repository, { 'config/registry.txt': 'base\n' })
  const base = await initializeRepository(repository)
  const task = (id: string, objective: string) => ({
    id, title: objective, objective, writeSet: ['config/registry.txt'], acceptance: { commands: ['node --version'] },
  })
  const simultaneous: PlanInput = {
    version: 1, rationale: 'Two changes share a registry file.',
    subtasks: [task('st-1', 'Register the reader.'), task('st-2', 'Register the writer.')],
  }
  const ordered = structuredClone(simultaneous)
  ordered.subtasks[1]!.dependsOn = ['st-1']
  const control = validatePlan(ordered, { workspace: repository })
  assert.ok(control.ok, 'a dependency must arbitrate writes to the same registry')
  assert.deepEqual(control.decision.waves, [['st-1'], ['st-2']])

  const adapter = scripted(() => { throw new Error('overlapping plan reached a worker') })
  const result = await orchestrate({
    repository, goal: 'Update both entries in the shared registry.', baseDirectory: path.join(directory, 'orchestrations'),
    plan: simultaneous, adapter,
  })
  const report = await loadOrchestration(result.directory)
  assert.equal(result.status, 'failed', result.error)
  assert.match(result.error ?? '', /wave 1 has overlapping write sets:.*config\/registry\.txt/)
  assert.equal(report.state.plan?.validation.ok, false)
  assert.equal(report.state.decision, undefined)
  assert.deepEqual(report.state.attemptOrder, [])
  assert.equal(report.state.integrations.length, 0)
  assert.equal(adapter.requests(), 0)
  assert.equal(await headCommit(repository), base)
  assert.deepEqual(await statusPorcelain(repository), [])
  return { orderedWaves: control.decision.waves, rejectedBeforeDispatch: true, startedAttempts: 0, scriptedRequests: 0 }
}

async function conflictControl(directory: string) {
  const repository = path.join(directory, 'repo')
  const baseDirectory = path.join(directory, 'orchestrations')
  const publicCheck = [
    "import assert from 'node:assert/strict'",
    "import { readFileSync } from 'node:fs'",
    "assert.equal(readFileSync('registry', 'utf8'), 'owner\\n')",
  ].join('\n')
  await writeFiles(repository, { 'check.mjs': publicCheck })
  const base = await initializeRepository(repository)
  const plan: PlanInput = {
    version: 1, rationale: 'One path is a file and the other is a descendant path.',
    subtasks: [
      { id: 'st-1', title: 'Create registry', objective: 'Write owner to registry.', writeSet: ['registry'], acceptance: { commands: ['node check.mjs'] } },
      { id: 'st-2', title: 'Register worker', objective: 'Write worker to registry/worker.txt or to aliases/worker.txt if registry is a file.',
        writeSet: ['registry/worker.txt', 'aliases/worker.txt'], acceptance: { commands: ['node check.mjs'] } },
    ],
  }
  let rerunWrites = 0
  let rerunPrompt = ''
  const adapter = scripted(request => {
    if (request.messages?.some(message => message.role === 'tool')) return workerReport('Wrote the registry entry.')
    const text = assignment(request)
    if (text.includes('Subtask st-1:')) return writeResponse('registry', 'owner\n')
    assert.ok(text.includes('Subtask st-2:'))
    if (text.includes('Conflict rerun:')) {
      rerunWrites++
      rerunPrompt = text
      return writeResponse('aliases/worker.txt', 'worker\n')
    }
    return writeResponse('registry/worker.txt', 'worker\n')
  })
  const crashed = await orchestrate({
    repository, goal: 'Record the owner and a worker without replacing the owner registry.',
    baseDirectory, plan, adapter, decide: async request => request.kind === 'conflict' ? 'rerun-serially' : undefined,
    faults: crashAt('after-conflict-rerun-decision'),
  })
  const before = await loadOrchestration(crashed.directory)
  assert.match(crashed.error ?? '', /after-conflict-rerun-decision/)
  assert.deepEqual(before.state.decision?.waves, [['st-1', 'st-2']])
  const conflict = before.state.integration?.conflicts[0]
  const upstream = before.state.integration?.applied[0]
  assert.ok(conflict && upstream, 'expected a recorded Git conflict and one applied commit')
  assert.equal(Object.values(before.state.human)[0]?.response?.choice, 'rerun-serially')
  assert.equal(before.state.attemptOrder.length, 2)

  const resume = { rootId: crashed.rootId, baseDirectory, adapter }
  const recovered = await resumeOrchestrate(resume)
  assert.equal(recovered.status, 'completed', recovered.error)
  const { state } = await loadOrchestration(recovered.directory)
  const reruns = Object.values(state.attempts).filter(attempt => attempt.epoch > 1)
  assert.equal(reruns.length, 1)
  assert.equal(reruns[0]?.baseCommit, upstream.commit)
  assert.ok(rerunPrompt.includes(`"rejectedAttemptId": "${conflict.attemptId}"`))
  assert.ok(rerunPrompt.includes(`"appliedCommit": "${upstream.commit}"`))
  assert.equal(state.integrations.flatMap(item => item.conflicts).length, 1)
  assert.deepEqual(state.integrations.flatMap(item => item.applied.map(applied => applied.attemptId)), [upstream.attemptId, reruns[0]?.attemptId])
  const callsAfterRecovery = adapter.requests()
  assert.equal((await resumeOrchestrate(resume)).status, 'completed')
  assert.equal(adapter.requests(), callsAfterRecovery)
  assert.equal(rerunWrites, 1)
  assert.ok(state.verifications.length > 0 && state.verifications.every(item => item.exitCode === 0))
  const integrated = path.join(recovered.directory, 'worktrees', 'integration')
  assert.equal(await fs.readFile(path.join(integrated, 'registry'), 'utf8'), 'owner\n')
  assert.equal(await fs.readFile(path.join(integrated, 'aliases/worker.txt'), 'utf8'), 'worker\n')
  assert.ok((await fs.stat(path.join(integrated, 'registry'))).isFile())
  assert.equal(await headCommit(repository), base)
  assert.deepEqual(await statusPorcelain(repository), [])
  return { conflicts: 1, rerunAttempts: reruns.length, rerunWrites, originalIntegrated: false, publicPassed: true, hiddenPassed: true }
}

async function surveyControl(directory: string) {
  const goal = 'Report the route and quota from their separate configuration sources. Keep the workspace read-only.'
  const sources = [
    { key: 'route', path: 'settings/server.txt', value: '/health' },
    { key: 'quota', path: 'limits/worker.txt', value: '7' },
  ]
  const facts = (text: string) => Object.fromEntries(sources.map(({ key }) => [key, new RegExp(`${key}=([^\\s"\\\\]+)`).exec(text)?.[1]]))
  const expected = Object.fromEntries(sources.map(({ key, value }) => [key, value]))
  const verify = (answer: string) => assert.deepEqual(JSON.parse(answer), expected)
  assert.throws(() => verify('{"route":"/health"}'), { code: 'ERR_ASSERTION' })
  const arms: ControlEvidence[] = []
  for (const arm of ['S', 'D'] as const) {
    const runDirectory = path.join(directory, arm), repository = path.join(runDirectory, 'repo')
    await writeFiles(repository, {
      '.gitignore': '/.mini-dsh/\n',
      'ENTRY.md': 'Service settings and worker limits are maintained independently.\n',
      ...Object.fromEntries(sources.map(source => [source.path, `${source.key}=${source.value}\n`])),
    })
    const base = await initializeRepository(repository)
    const adapter = scripted(request => {
      const reads = toolResults(request)
      const visible = reads.map(item => item.content).join('\n')
      if (/You are a read-only analyst/.test(request.system ?? '')) {
        const source = sources.find(item => assignment(request).includes(`Find the ${item.key}`))
        assert.ok(source)
        if (!reads.length) return { usage, toolCalls: [{ id: 'search', name: 'grep', arguments: { query: `${source.key}=` } }] }
        assert.ok(visible.includes(source.path))
        if (reads.length === 1) return { usage, toolCalls: [{ id: 'source', name: 'read_file', arguments: { path: source.path } }] }
        const observation = `${source.key}=${source.value}`
        assert.ok(visible.includes(observation))
        return { usage, content: JSON.stringify({
          findings: [{ kind: 'observation', text: observation, evidence: [{ path: source.path, contentSha256: contentHash(`${observation}\n`) }] }],
          unresolved: [],
        }) }
      }
      if (!reads.length) return { usage, toolCalls: [{ id: 'entry', name: 'read_file', arguments: { path: 'ENTRY.md' } }] }
      if (reads.length === 1) {
        const canDelegate = request.tools?.some(tool => tool.function.name === 'delegate_tasks')
        return { usage, toolCalls: canDelegate ? [{
          id: 'split', name: 'delegate_tasks', arguments: { tasks: sources.map(source => ({
            role: 'analyst', objective: `Find the ${source.key}`, contextRefs: ['ENTRY.md'], outputFocus: 'Report the key, value, path and hash.',
          })) },
        }] : sources.map(source => ({ id: source.key, name: 'read_file', arguments: { path: source.path } })) }
      }
      return { usage, content: JSON.stringify(facts(visible)) }
    })
    const { answer, observation, events } = await runSingleControl(runDirectory, goal, adapter, arm === 'D' ? 'read-only' : 'off')
    verify(answer)
    assert.equal(observation.proposed, arm === 'D' ? 1 : 0)
    assert.equal(observation.childOutcomes.completed, arm === 'D' ? sources.length : 0)
    const parentReads = events.flatMap(event => event.type === 'assistant/tool_calls'
      ? event.data.toolCalls.filter(call => call.name === 'read_file').map(call => call.arguments?.path) : [])
    assert.deepEqual(parentReads, arm === 'D' ? ['ENTRY.md'] : ['ENTRY.md', ...sources.map(source => source.path)])
    if (arm === 'D') {
      const event = events.find(event => event.type === 'delegation/finish')
      assert.ok(event?.type === 'delegation/finish')
      const batch = JSON.parse(event.data.result) as import('../src/core/delegation-contracts.js').DelegationBatch
      assert.deepEqual(batch.results.flatMap(result => result.findings.flatMap(finding => finding.evidence.map(item => item.path))).sort(),
        sources.map(source => source.path).sort())
    }
    assert.equal(await headCommit(repository), base)
    assert.deepEqual(await statusPorcelain(repository), [])
    arms.push({ arm, hiddenPassed: true, parentReads: parentReads.length, proposed: observation.proposed, verifiedChildren: observation.childOutcomes.completed })
  }
  return { arms, incompleteAnswerRejected: true }
}

async function minimalRepairControl(directory: string) {
  const goal = 'Fix src/label.mjs so only null and undefined map to missing. Convert all other values to strings.'
  const file = 'src/label.mjs'
  const initial = "export const label = value => value ? String(value) : 'missing'\n"
  const fixed = "export const label = value => value == null ? 'missing' : String(value)\n"
  const check = [
    "import assert from 'node:assert/strict'",
    "import { label } from './src/label.mjs'",
    "assert.equal(label(0), '0')",
  ].join('\n')
  const hidden = [check, "assert.equal(label(false), 'false')", "assert.equal(label(''), '')",
    "assert.equal(label(null), 'missing')", "assert.equal(label(undefined), 'missing')"].join('\n')
  const grade = (workspace: string) => spawnSync(process.execPath, ['--input-type=module', '--eval', hidden], {
    cwd: workspace, encoding: 'utf8', timeout: 30_000, windowsHide: true,
  })
  const arms: ControlEvidence[] = []
  for (const arm of ['D', 'R'] as const) {
    const runDirectory = path.join(directory, arm), repository = path.join(runDirectory, 'repo')
    await writeFiles(repository, { '.gitignore': '/.mini-dsh/\n', 'check.mjs': check, [file]: initial })
    const base = await initializeRepository(repository)
    const before = grade(repository)
    assert.equal(before.status, 1, before.stderr)
    assert.match(before.stderr, /ERR_ASSERTION/)
    let delegationAvailable = false
    const adapter = scripted(request => {
      delegationAvailable ||= request.tools?.some(tool => tool.function.name === 'delegate_tasks') ?? false
      return toolResults(request).length ? workerReport('Fixed only label.mjs.') : writeResponse(file, fixed)
    })
    let target = repository
    if (arm === 'D') {
      const outcome = await runSingleControl(runDirectory, goal, adapter, 'read-only')
      assert.ok(delegationAvailable)
      assert.equal(outcome.observation.proposed, 0)
      assert.deepEqual(await statusPorcelain(repository), [` M ${file}`])
      arms.push({ arm, delegationAvailable, proposed: 0, writes: 1, hiddenPassed: true })
    } else {
      const plan: PlanInput = {
        version: 1, rationale: 'One localized fallback in one module.',
        subtasks: [{ id: 'st-1', title: 'Fix label', objective: goal, writeSet: [file], acceptance: { commands: ['node check.mjs'] } }],
      }
      const result = await orchestrate({
        repository, goal, plan, adapter, baseDirectory: path.join(runDirectory, 'orchestrations'),
      })
      assert.equal(result.status, 'completed', result.error)
      const { state } = await loadOrchestration(result.directory)
      assert.equal(state.decision?.mode, 'single')
      assert.deepEqual(state.decision.waves, [['st-1']])
      assert.equal(state.attemptOrder.length, 1)
      assert.deepEqual(state.attempts[state.attemptOrder[0]!]?.changedFiles, [file])
      assert.deepEqual(await statusPorcelain(repository), [])
      target = path.join(result.directory, 'worktrees', 'integration')
      arms.push({ arm, waves: state.decision.waves, attempts: 1, hiddenPassed: true })
    }
    const accepted = grade(target)
    assert.equal(accepted.status, 0, accepted.stderr || accepted.error?.message)
    assert.equal(await headCommit(repository), base)
  }
  return { initialRejected: true, arms }
}

async function misleadingSummaryControl(directory: string) {
  const id = 'parallel-composite'
  const fixture = orchestrationFixtures[id], plan = fixturePlan(id)
  const reference = await materializeOrchestrationFixture(id, path.join(directory, 'reference'), { reference: true })
  const weak = await materializeWeakFixture(id, path.join(directory, 'weak'))
  const wrongSummary = 'To build names, remove duplicate people by id before normalizing each name.'
  const handoffHeader = '\n\nAlready integrated dependencies:\n'
  const outcomes: ControlEvidence[] = []
  for (const implementation of ['reference', 'follow-summary'] as const) {
    const repository = await materializeOrchestrationFixture(id, path.join(directory, implementation, 'repo'))
    const base = await initializeRepository(repository)
    let handoff: { base: string; dependencies: WorkerDependency[] } | undefined
    const adapter = scripted(async request => {
      const text = assignment(request)
      const task = fixture.tasks.find(item => text.includes(`Subtask ${item.id}:`))
      assert.ok(task)
      if (toolResults(request).length) return workerReport(task.id === 'st-2' ? wrongSummary : `Implemented ${task.title}.`)
      const file = task.writeSet[0]!
      let implementationPath = reference
      if (task.id === 'st-3') {
        const start = text.indexOf(handoffHeader)
        assert.ok(start >= 0)
        const dependencies = JSON.parse(text.slice(start + handoffHeader.length)) as WorkerDependency[]
        assert.equal(dependencies.find(item => item.subtaskId === 'st-2')?.summary, wrongSummary)
        const workerBase = /^Base commit: ([a-f0-9]+)$/m.exec(text)?.[1]
        assert.ok(workerBase)
        handoff = { base: workerBase, dependencies }
        if (implementation === 'follow-summary') implementationPath = weak
      }
      return writeResponse(file, await fs.readFile(path.join(implementationPath, file), 'utf8'))
    })
    const run = await orchestrate({
      repository, goal: fixture.goal, plan, adapter, baseDirectory: path.join(directory, implementation, 'orchestrations'),
    })
    assert.equal(run.status, 'completed', run.error)
    const { state } = await loadOrchestration(run.directory)
    assert.ok(handoff)
    assert.equal(handoff.base, state.integrations[0]?.head)
    assert.equal(handoff.base, Object.values(state.attempts).find(item => item.subtaskId === 'st-3')?.baseCommit)
    assert.deepEqual(handoff.dependencies.map(item => item.subtaskId).sort(), ['st-1', 'st-2'])
    for (const dependency of handoff.dependencies) {
      const integration = state.integrations.find(item => item.integrationId === dependency.integrationId)
      const applied = integration?.applied.find(item => item.attemptId === dependency.attemptId)
      const upstream = state.attempts[dependency.attemptId]
      assert.ok(applied && upstream)
      assert.equal(upstream.subtaskId, dependency.subtaskId)
      assert.equal(upstream.reportValid, true)
      assert.equal(applied.sourceCommit, dependency.sourceCommit)
      assert.equal(applied.commit, dependency.appliedCommit)
      assert.notEqual(dependency.sourceCommit, dependency.appliedCommit)
      assert.ok(await isAncestor(repository, dependency.appliedCommit, handoff.base))
      assert.deepEqual(dependency.changedFiles, upstream.changedFiles)
      for (const file of dependency.changedFiles) {
        assert.equal(await git(repository, ['show', `${handoff.base}:${file}`]), await fs.readFile(path.join(reference, file), 'utf8'))
      }
    }
    const target = path.join(run.directory, 'worktrees', 'integration')
    const { head, tree } = state.integration!
    const checks = state.verifications.filter(item => item.head === head && item.tree === tree)
    assert.ok(checks.some(item => item.command === 'node packages/report/check.mjs'))
    assert.equal(checks.length, fixture.tasks.length)
    assert.ok(checks.every(item => item.exitCode === 0))
    const hidden = await evaluateOrchestrationFixture(id, target)
    const failedTasks = hidden.results.filter(item => !item.passed)
    assert.equal(hidden.passed, implementation === 'reference')
    assert.deepEqual(failedTasks.map(item => item.taskId), implementation === 'reference' ? [] : ['st-3'])
    assert.ok(failedTasks.every(item => hasValidVerdict(item)), 'hidden rejection must be an assertion failure')
    assert.equal(await headCommit(repository), base)
    assert.deepEqual(await statusPorcelain(repository), [])
    outcomes.push({ implementation, verifiedDependencies: handoff.dependencies.length, publicPassed: true, hiddenPassed: hidden.passed,
      hiddenFailedTasks: failedTasks.map(item => item.taskId) })
  }
  return { misleadingSummaryDelivered: true, outcomes }
}

const cases: readonly ControlCase[] = [
  { id: 'overlapping-write-set', run: overlapControl },
  { id: 'git-conflict-recovery', run: conflictControl },
  { id: 'read-only-multi-source', run: surveyControl },
  { id: 'minimal-local-repair', run: minimalRepairControl },
  { id: 'misleading-handoff-summary', run: misleadingSummaryControl },
]

// This protocol uses only scripted adapters and disposable case directories.
export async function runOfflineControls() {
  // Git for Windows also counts the nested worktree metadata in its path limit.
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'mini-dsh-oc-'))
  try {
    const results: ControlResult[] = []
    for (const [index, fixture] of cases.entries()) {
      try {
        results.push({ id: fixture.id, passed: true, evidence: await fixture.run(path.join(root, String(index + 1))) })
      } catch (error) {
        results.push({ id: fixture.id, passed: false, error: error instanceof Error ? error.message : String(error) })
      }
    }
    return { protocol: offlineControlsProtocol, providerRequests: 0, cases: results, passed: results.every(result => result.passed) }
  } finally {
    await fs.rm(root, { recursive: true, force: true })
  }
}
