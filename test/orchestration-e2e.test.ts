import test from 'node:test'
import { diagnoseOrchestration } from './orchestration-diagnostics.js'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { Writable } from 'node:stream'
import type { ChatRequest, ChatResponse, ToolCall } from '../src/core/contracts.js'
import { branchExists, commitAll, findCommitByTrailer, git, headCommit, readCommit, resetHard, stageAll, statusPorcelain } from '../src/orchestration/git.js'
import { orchestrate, resumeOrchestrate } from '../src/orchestration/orchestrator.js'
import { crashAt } from '../src/orchestration/faults.js'
import { formatOrchestration, loadOrchestration } from '../src/orchestration/inspect.js'
import { integrationBranchName } from '../src/orchestration/worktrees.js'
import type { HumanRequestData, PlanInput } from '../src/orchestration/contracts.js'
import { parseOrchestrateArgs, runOrchestrateCli } from '../src/app/orchestrate-cli.js'
import { inspectSession } from '../src/core/session-inspect.js'

const usage = { inputTokens: 100, outputTokens: 10, totalTokens: 110, source: 'provider' as const, uncertain: false }
const doneReport = '```json\n{"status":"done","summary":"wrote the file","uncertainties":[],"sources":[{"path":"src/a.txt"}]}\n```'
function scripted(steps: ToolCall[], final = doneReport) {
  let index = 0
  return {
    provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 100_000 } },
    chat: async (): Promise<ChatResponse> => index < steps.length ? { usage, toolCalls: [steps[index++]!] } : { usage, content: final, complete: true, finishReason: 'stop' },
  }
}
let nextCall = 0
const write = (target: string, content: string): ToolCall => ({ id: `call-${++nextCall}`, name: 'write_file', arguments: { path: target, content } })
async function repository(t: import('node:test').TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'orch-e2e-'))
  t.after(async () => { await fs.rm(root, { recursive: true, force: true }) })
  const repo = path.join(root, 'repo')
  await fs.mkdir(repo)
  await git(repo, ['init', '--quiet'])
  await git(repo, ['config', 'core.autocrlf', 'false'])
  await fs.writeFile(path.join(repo, 'check.mjs'), `import fs from 'node:fs'\nconst text = fs.readFileSync(new URL('./src/a.txt', import.meta.url), 'utf8')\nif (text !== 'hello\\n') { console.error('FAIL'); process.exit(1) }\nconsole.log('PASS')\n`)
  await fs.writeFile(path.join(repo, 'base.txt'), 'base\n')
  await stageAll(repo)
  const baseCommit = await commitAll(repo, 'initial')
  return { root, repo, baseCommit, baseDirectory: path.join(root, 'orch') }
}
const plan: PlanInput = {
  version: 1, rationale: 'one independent file',
  subtasks: [{ id: 'st-1', title: 'write a', objective: 'create src/a.txt containing hello', writeSet: ['src/a.txt'], acceptance: { commands: ['node check.mjs'] } }],
}
function options(repo: string, baseDirectory: string, adapter: ReturnType<typeof scripted>, extra: { rootBudget?: { maxModelRequests?: number }; approval?: { approve: () => Promise<boolean> } } = {}) {
  return {
    repository: repo, goal: 'create src/a.txt', plan, baseDirectory, adapter, model: 'scripted/test',
    approval: { writes: 'auto' as const, bash: 'ask' as const, approve: extra.approval?.approve ?? (async () => true) },
    maxWorkers: 1, ...(extra.rootBudget ? { rootBudget: extra.rootBudget } : {}),
  }
}

test('single-attempt orchestration commits in a worktree, integrates, verifies and finishes', async t => {
  const { repo, baseCommit, baseDirectory } = await repository(t)
  const result = await orchestrate(options(repo, baseDirectory, scripted([write('src/a.txt', 'hello\n')])))
  assert.equal(result.status, 'completed', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(report.state.status, 'completed')
  assert.equal(report.state.verifications.length, 1)
  assert.equal(report.state.verifications[0]?.exitCode, 0)
  const attemptId = report.state.attemptOrder[0]!, attempt = report.state.attempts[attemptId]!
  assert.equal(attempt.outcome, 'succeeded')
  assert.deepEqual(attempt.changedFiles, ['src/a.txt'])
  assert.equal(result.integrationBranch, integrationBranchName(result.rootId))
  assert.equal(await branchExists(repo, result.integrationBranch!), true)
  assert.equal(await findCommitByTrailer(repo, attempt.branch!, attemptId), attempt.commit)
  assert.equal(await fs.readFile(path.join(result.directory, 'worktrees', 'integration', 'src', 'a.txt'), 'utf8'), 'hello\n')
  assert.equal(await headCommit(repo), baseCommit)
  assert.deepEqual(await statusPorcelain(repo), [])
  await assert.rejects(fs.stat(path.join(repo, 'src', 'a.txt')))
  assert.ok(result.reportRef)
  const artifact = path.join(result.directory, 'artifacts', `sha256-${result.reportRef!.slice(7)}.json`)
  assert.equal(JSON.parse(await fs.readFile(artifact, 'utf8')).status, 'completed')
  // worker 会话仍是普通会话日志：现有只读 inspect 必须能完整读取。
  const inspection = await inspectSession(path.join(result.directory, 'sessions', attemptId, attempt.sessionId!, 'events.jsonl'))
  assert.equal(inspection.integrity.complete, true)
  assert.equal(inspection.session.id, attempt.sessionId)
})

test('a worker that changes nothing is recorded as no_changes and is not integrated', async t => {
  const { repo, baseDirectory } = await repository(t)
  const result = await orchestrate(options(repo, baseDirectory, scripted([])))
  assert.equal(result.status, 'failed')
  const report = await loadOrchestration(result.directory)
  const attempt = report.state.attempts[report.state.attemptOrder[0]!]!
  assert.equal(attempt.outcome, 'no_changes')
  assert.equal(report.state.integration, undefined)
  assert.equal(await branchExists(repo, integrationBranchName(result.rootId)), false)
})

test('writes outside the declared write set are refused before integration', async t => {
  const { repo, baseDirectory } = await repository(t)
  const result = await orchestrate(options(repo, baseDirectory, scripted([write('outside.txt', 'nope\n')])))
  assert.equal(result.status, 'failed')
  const report = await loadOrchestration(result.directory)
  const attempt = report.state.attempts[report.state.attemptOrder[0]!]!
  assert.equal(attempt.outcome, 'scope_violation')
  assert.deepEqual(attempt.scopeViolations, ['outside.txt'])
  assert.equal(report.state.integration, undefined)
  assert.equal(await fs.readFile(path.join(result.directory, 'worktrees', attempt.attemptId, 'outside.txt'), 'utf8'), 'nope\n')
})

test('the root budget stops the worker before a second provider request', async t => {
  const { repo, baseDirectory } = await repository(t)
  const result = await orchestrate(options(repo, baseDirectory, scripted([write('src/a.txt', 'hello\n'), write('src/a.txt', 'again\n')]), { rootBudget: { maxModelRequests: 1 } }))
  assert.equal(result.status, 'failed')
  const report = await loadOrchestration(result.directory)
  const attempt = report.state.attempts[report.state.attemptOrder[0]!]!
  assert.equal(attempt.outcome, 'budget_stopped')
  assert.equal(attempt.runStatus, 'max_steps')
  assert.equal(report.totals.requests, 1)
  assert.equal(report.state.integration, undefined)
})

const compositePlan: PlanInput = {
  version: 1, rationale: 'three independent files; the index depends on both parsers',
  subtasks: [
    { id: 'st-1', title: 'write a', objective: 'create src/a.txt containing a', writeSet: ['src/a.txt'], acceptance: { commands: ['node check.mjs'] } },
    { id: 'st-2', title: 'write b', objective: 'create src/b.txt containing b', writeSet: ['src/b.txt'], acceptance: { commands: ['node check.mjs'] } },
    { id: 'st-3', title: 'write index', objective: 'create src/index.txt containing a+b', writeSet: ['src/index.txt'], dependsOn: ['st-1', 'st-2'], acceptance: { commands: ['node check.mjs'] } },
  ],
}
async function compositeRepository(t: import('node:test').TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'orch-parallel-'))
  t.after(async () => { await fs.rm(root, { recursive: true, force: true }) })
  const repo = path.join(root, 'repo')
  await fs.mkdir(repo)
  await git(repo, ['init', '--quiet'])
  await git(repo, ['config', 'core.autocrlf', 'false'])
  await fs.writeFile(path.join(repo, 'check.mjs'), `import fs from 'node:fs'\nconst read = relative => fs.readFileSync(new URL(relative, import.meta.url), 'utf8')\nif (read('./src/a.txt') !== 'a\\n') { console.error('a'); process.exit(1) }\nif (read('./src/b.txt') !== 'b\\n') { console.error('b'); process.exit(1) }\nif (read('./src/index.txt') !== 'a+b\\n') { console.error('index'); process.exit(1) }\nconsole.log('PASS')\n`)
  await fs.writeFile(path.join(repo, 'base.txt'), 'base\n')
  await stageAll(repo)
  const baseCommit = await commitAll(repo, 'initial')
  return { root, repo, baseCommit, baseDirectory: path.join(root, 'orch') }
}
const reportFor = (target: string) => `\`\`\`json\n${JSON.stringify({ status: 'done', summary: `wrote ${target}`, uncertainties: [], sources: [{ path: target }] })}\n\`\`\``
function compositeAdapter(coincide = true) {
  const writes: Record<string, [string, string]> = {
    'st-1': ['src/a.txt', 'a\n'], 'st-2': ['src/b.txt', 'b\n'], 'st-3': ['src/index.txt', 'a+b\n'],
  }
  let arrivals = 0, release!: () => void
  const barrier = new Promise<void>(resolve => { release = resolve })
  const adapter = {
    provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 100_000 } },
    chat: async (request: ChatRequest): Promise<ChatResponse> => {
      const messages = request.messages ?? []
      const text = messages.map(message => typeof message.content === 'string' ? message.content : '').join('\n')
      const id = text.includes('Subtask st-3') ? 'st-3' : text.includes('Subtask st-2') ? 'st-2' : 'st-1'
      if (!messages.some(message => message.role === 'tool')) {
        // 两个第一波 worker 都必须先到达模型调用，保证 started/finished 区间确实重叠。
        if (coincide && (id === 'st-1' || id === 'st-2')) {
          arrivals++
          if (arrivals === 2) release()
          await Promise.race([barrier, new Promise(resolve => setTimeout(resolve, 2000))])
        }
        const [target, content] = writes[id]!
        return { usage, toolCalls: [write(target, content)], complete: true }
      }
      return { usage, content: reportFor(writes[id]![0]), complete: true, finishReason: 'stop' }
    },
  }
  return adapter
}

test('two workers run in the same wave and a dependent third runs after integration', async t => {
  const { repo, baseCommit, baseDirectory } = await compositeRepository(t)
  const worker = compositeAdapter()
  let assignment = ''
  const adapter = {
    ...worker,
    chat(request: ChatRequest) {
      const message = request.messages?.find(item => item.role === 'user' && typeof item.content === 'string' && item.content.includes('Subtask st-3'))
      if (message) assignment = message.content as string
      return worker.chat(request)
    },
  }
  const result = await orchestrate({
    repository: repo, goal: 'create three files', plan: compositePlan, baseDirectory, adapter, model: 'scripted/test',
    maxWorkers: 2, approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  assert.equal(result.status, 'completed', result.error)
  const report = await loadOrchestration(result.directory)
  assert.deepEqual(report.state.decision?.waves, [['st-1', 'st-2'], ['st-3']])
  assert.equal(report.state.integrations.length, 2)
  const appliedSubtasks = report.state.integrations.flatMap(integration => integration.applied.map(item => report.state.attempts[item.attemptId]!.subtaskId))
  assert.deepEqual(appliedSubtasks, ['st-1', 'st-2', 'st-3'])
  const waveOne = report.state.attemptOrder.map(id => report.state.attempts[id]!).filter(attempt => attempt.wave === 0)
  assert.equal(waveOne.length, 2)
  const started = (attemptId: string) => report.events.find(event => event.type === 'attempt/started' && event.data.attemptId === attemptId)!.at
  const finished = (attemptId: string) => report.events.find(event => event.type === 'attempt/finished' && event.data.attemptId === attemptId)!.at
  const [first, second] = waveOne
  assert.ok(Date.parse(started(first!.attemptId)) < Date.parse(finished(second!.attemptId)))
  assert.ok(Date.parse(started(second!.attemptId)) < Date.parse(finished(first!.attemptId)))
  const indexAttempt = report.state.attemptOrder.map(id => report.state.attempts[id]!).find(attempt => attempt.subtaskId === 'st-3')!
  assert.equal(indexAttempt.wave, 1)
  const firstWave = report.state.integrations[0]!
  assert.equal(indexAttempt.baseCommit, firstWave.head)
  for (const applied of firstWave.applied) {
    assert.notEqual(applied.commit, applied.sourceCommit)
    assert.ok(assignment.includes(`"appliedCommit": "${applied.commit}"`))
    assert.ok(assignment.includes(`"sourceCommit": "${applied.sourceCommit}"`))
  }
  assert.equal(await fs.readFile(path.join(indexAttempt.worktree!, 'src', 'a.txt'), 'utf8'), 'a\n')
  assert.equal(report.state.verifications.length, 1)
  assert.equal(report.state.verifications[0]?.exitCode, 0)
  const formatted = formatOrchestration({ ...report, events: report.events.length })
  assert.ok(formatted.includes(`decision reason: ${report.state.decision?.reason}`))
  assert.match(formatted, /wave 1: subtasks=st-1,st-2 started=2 sessions=2/)
  assert.match(formatted, /wave 2: subtasks=st-3 started=1 sessions=1/)
  let json = ''
  const output = new Writable({ write(chunk, _encoding, callback) { json += chunk.toString(); callback() } })
  assert.equal(await runOrchestrateCli(['inspect', report.logPath, '--json'], output), 0)
  assert.deepEqual(JSON.parse(json).decision, {
    planVersion: 1, mode: 'parallel', reason: report.state.decision?.reason, startedAttempts: 3,
    waves: [
      { wave: 1, subtasks: ['st-1', 'st-2'], startedAttempts: 2, workerSessions: 2 },
      { wave: 2, subtasks: ['st-3'], startedAttempts: 1, workerSessions: 1 },
    ],
  })
  assert.match(formatted, /integration\[0\] finished/)
  assert.match(formatted, /integration\[1\] finished/)
  assert.match(formatted, /approvals: total=/)
  assert.equal(await headCommit(repo), baseCommit)
  assert.deepEqual(await statusPorcelain(repo), [])
})

test('resume finds legacy replayed SHAs on the actual chain and withholds unconfirmed summaries', async t => {
  const { repo, baseDirectory } = await compositeRepository(t)
  const model = compositeAdapter(false)
  const crashed = await orchestrate({
    repository: repo, goal: 'create three files', baseDirectory, plan: compositePlan, adapter: model,
    faults: crashAt('after-integration-finished'),
  })
  const original = await loadOrchestration(crashed.directory)
  const integration = original.state.integration!
  assert.equal(integration.status, 'finished')
  assert.equal(original.state.attemptOrder.length, 2)
  const replacements: string[] = []
  let parent = integration.baseCommit
  for (const applied of integration.applied) {
    const commit = await readCommit(repo, applied.commit)
    parent = (await git(repo, ['-c', 'user.name=replay', '-c', 'user.email=replay@example.com',
      'commit-tree', commit.tree, '-p', parent, '-m', commit.message])).trim()
    assert.notEqual(parent, applied.commit)
    replacements.push(parent)
  }
  await resetHard(path.join(crashed.directory, 'worktrees', 'integration'), parent)
  const legacy = original.events.map(event => {
    if (event.type === 'integration/finished') return { ...event, data: { ...event.data, head: parent } }
    if (event.type === 'attempt/finished') return { ...event, data: { ...event.data, reportValid: undefined } }
    return event
  })
  await fs.writeFile(original.logPath, `${legacy.map(event => JSON.stringify(event)).join('\n')}\n`)

  let assignment = ''
  const adapter = { ...model, chat(request: ChatRequest) {
    const message = request.messages?.find(item => item.role === 'user')
    if (typeof message?.content === 'string') assignment = message.content
    return model.chat(request)
  } }
  const resumed = await resumeOrchestrate({ rootId: crashed.rootId, baseDirectory, adapter })
  if (resumed.status !== 'completed') await diagnoseOrchestration(t, resumed.directory)
  assert.equal(resumed.status, 'completed', resumed.error)
  assert.ok(assignment.includes(`Base commit: ${parent}`))
  for (const commit of replacements) assert.ok(assignment.includes(`"appliedCommit": "${commit}"`))
  assert.equal(assignment.split('"replayed": true').length, 3)
  assert.equal(assignment.includes('"summary":'), false)
})

test('resume blocks downstream dispatch when the finished integration tree disagrees with Git', async t => {
  const { repo, baseDirectory } = await compositeRepository(t)
  const adapter = compositeAdapter(false)
  const crashed = await orchestrate({
    repository: repo, goal: 'create three files', baseDirectory, plan: compositePlan, adapter,
    faults: crashAt('after-integration-finished'),
  })
  const original = await loadOrchestration(crashed.directory)
  const altered = original.events.map(event => event.type === 'integration/finished'
    ? { ...event, data: { ...event.data, tree: 'f'.repeat(40) } } : event)
  await fs.writeFile(original.logPath, `${altered.map(event => JSON.stringify(event)).join('\n')}\n`)
  let calls = 0
  const resumed = await resumeOrchestrate({ rootId: crashed.rootId, baseDirectory, adapter: { ...adapter, chat(request) {
    calls++
    return adapter.chat(request)
  } } })
  assert.equal(resumed.status, 'needs_human', resumed.error)
  assert.match(resumed.error!, /cannot hand off dependencies for st-3.*tree does not match/)
  assert.equal(calls, 0)
  const { state } = await loadOrchestration(resumed.directory)
  assert.deepEqual(state.attemptOrder, original.state.attemptOrder)
  assert.equal(state.finished, undefined)
})

test('single mode executes the same plan one worker at a time', async t => {
  const { repo, baseDirectory } = await compositeRepository(t)
  const result = await orchestrate({
    repository: repo, goal: 'create three files', plan: compositePlan, baseDirectory, adapter: compositeAdapter(false), model: 'scripted/test',
    mode: 'single', maxWorkers: 2, approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  if (result.status !== 'completed') await diagnoseOrchestration(t, result.directory)
  assert.equal(result.status, 'completed', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(report.state.decision?.mode, 'single')
  const waveOne = report.state.attemptOrder.map(id => report.state.attempts[id]!).filter(attempt => attempt.wave === 0)
  const finished = (attemptId: string) => report.events.find(event => event.type === 'attempt/finished' && event.data.attemptId === attemptId)!.at
  const started = (attemptId: string) => report.events.find(event => event.type === 'attempt/started' && event.data.attemptId === attemptId)!.at
  assert.ok(Date.parse(finished(waveOne[0]!.attemptId)) <= Date.parse(started(waveOne[1]!.attemptId)))
})

const conflictPlan: PlanInput = {
  version: 1, rationale: 'two independent paths that collide at the file/directory level',
  subtasks: [
    { id: 'st-1', title: 'write file', objective: 'create the blocked file', writeSet: ['blocked'], acceptance: { commands: ['node check.mjs'] } },
    { id: 'st-2', title: 'write nested', objective: 'create blocked/x.txt', writeSet: ['blocked/x.txt'], acceptance: { commands: ['node check.mjs'] } },
  ],
}
async function conflictRepository(t: import('node:test').TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'orch-conflict-'))
  t.after(async () => { await fs.rm(root, { recursive: true, force: true }) })
  const repo = path.join(root, 'repo')
  await fs.mkdir(repo)
  await git(repo, ['init', '--quiet'])
  await git(repo, ['config', 'core.autocrlf', 'false'])
  await fs.writeFile(path.join(repo, 'check.mjs'), `import fs from 'node:fs'\nconst text = fs.readFileSync(new URL('./blocked', import.meta.url), 'utf8')\nif (text !== 'file\\n') { console.error('FAIL'); process.exit(1) }\nconsole.log('PASS')\n`)
  await fs.writeFile(path.join(repo, 'base.txt'), 'base\n')
  await stageAll(repo)
  const baseCommit = await commitAll(repo, 'initial')
  return { root, repo, baseCommit, baseDirectory: path.join(root, 'orch') }
}
function conflictAdapter() {
  return {
    provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 100_000 } },
    chat: async (request: ChatRequest): Promise<ChatResponse> => {
      const messages = request.messages ?? []
      const text = messages.map(message => typeof message.content === 'string' ? message.content : '').join('\n')
      if (text.includes('Subtask st-2')) {
        return messages.some(message => message.role === 'tool')
          ? { usage, content: reportFor('blocked/x.txt'), complete: true, finishReason: 'stop' }
          : { usage, toolCalls: [write('blocked/x.txt', 'x\n')], complete: true }
      }
      return messages.some(message => message.role === 'tool')
        ? { usage, content: reportFor('blocked'), complete: true, finishReason: 'stop' }
        : { usage, toolCalls: [write('blocked', 'file\n')], complete: true }
    },
  }
}
function conflictOptionsFor(choice: string, decisions: HumanRequestData[]) {
  return async (request: HumanRequestData) => { decisions.push(request); return choice }
}

test('a file/directory conflict asks the host; skip-subtask yields partial', async t => {
  const { repo, baseCommit, baseDirectory } = await conflictRepository(t)
  const decisions: HumanRequestData[] = []
  const result = await orchestrate({
    repository: repo, goal: 'create both paths', plan: conflictPlan, baseDirectory, adapter: conflictAdapter(), model: 'scripted/test',
    maxWorkers: 2, decide: conflictOptionsFor('skip-subtask', decisions), approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  assert.equal(result.status, 'partial', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(report.state.status, 'partial')
  assert.equal(report.state.finished?.status, 'partial')
  assert.equal(decisions.length, 1)
  assert.equal(decisions[0]?.kind, 'conflict')
  assert.deepEqual(decisions[0]?.options, ['rerun-serially', 'skip-subtask', 'abort'])
  const human = Object.values(report.state.human)[0]!
  assert.equal(human.response?.choice, 'skip-subtask')
  assert.equal(report.state.integrations.length, 1)
  assert.equal(report.state.integrations[0]?.status, 'finished')
  assert.equal(report.state.integrations[0]?.conflicts.length, 1)
  const applied = report.state.integrations[0]!.applied.map(item => report.state.attempts[item.attemptId]!.subtaskId)
  assert.deepEqual(applied, ['st-1'])
  assert.equal(report.state.verifications.length, 1)
  assert.equal(report.state.verifications[0]?.exitCode, 0)
  assert.equal(await headCommit(repo), baseCommit)
  assert.deepEqual(await statusPorcelain(repo), [])
})

test('abort after a conflict stops the root as cancelled and keeps the integration for inspection', async t => {
  const { repo, baseDirectory } = await conflictRepository(t)
  const decisions: HumanRequestData[] = []
  const result = await orchestrate({
    repository: repo, goal: 'create both paths', plan: conflictPlan, baseDirectory, adapter: conflictAdapter(), model: 'scripted/test',
    maxWorkers: 2, decide: conflictOptionsFor('abort', decisions), approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  assert.equal(result.status, 'cancelled', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(report.state.status, 'cancelled')
  assert.equal(report.state.finished?.status, 'cancelled')
  assert.equal(Object.values(report.state.human)[0]?.response?.choice, 'abort')
  assert.equal(report.state.integrations[0]?.status, 'started')
  assert.equal(report.state.verifications.length, 0)
  assert.ok(report.events.some(event => event.type === 'control/stop'))
})

test('without a decision the root stops at needs_human with the request pending', async t => {
  const { repo, baseDirectory } = await conflictRepository(t)
  const result = await orchestrate({
    repository: repo, goal: 'create both paths', plan: conflictPlan, baseDirectory, adapter: conflictAdapter(), model: 'scripted/test',
    maxWorkers: 2, decide: async () => undefined, approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  assert.equal(result.status, 'needs_human', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(report.state.status, 'needs_human')
  assert.equal(report.state.finished, undefined)
  assert.equal(report.state.integrations[0]?.status, 'started')
  assert.equal(Object.values(report.state.human)[0]?.response, undefined)
})

test('rerun-serially creates a new attempt on the integration head', async t => {
  const { repo, baseDirectory } = await conflictRepository(t)
  const decisions: HumanRequestData[] = []
  const model = conflictAdapter()
  let rerunAssignment = ''
  const adapter = { ...model, chat(request: ChatRequest) {
    const message = request.messages?.find(item => item.role === 'user' && typeof item.content === 'string' && item.content.includes('Conflict rerun:'))
    if (typeof message?.content === 'string') rerunAssignment = message.content
    return model.chat(request)
  } }
  const result = await orchestrate({
    repository: repo, goal: 'create both paths', plan: conflictPlan, baseDirectory, adapter, model: 'scripted/test',
    maxWorkers: 2, decide: conflictOptionsFor('rerun-serially', decisions), approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  assert.equal(result.status, 'partial', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(Object.values(report.state.human)[0]?.response?.choice, 'rerun-serially')
  const attempts = report.state.attemptOrder.map(id => report.state.attempts[id]!).filter(attempt => attempt.subtaskId === 'st-2')
  assert.equal(attempts.length, 2)
  assert.deepEqual(attempts.map(attempt => attempt.epoch), [1, 2])
  assert.equal(attempts[1]?.outcome, 'no_changes')
  assert.equal(attempts[1]?.baseCommit, report.state.integrations[0]?.head)
  assert.ok(rerunAssignment.includes(`"rejectedAttemptId": "${attempts[0]!.attemptId}"`))
  assert.ok(rerunAssignment.includes(`"appliedCommit": "${report.state.integrations[0]!.applied[0]!.commit}"`))
  assert.equal(report.state.integrations[0]?.status, 'finished')
  assert.equal(report.state.verifications[0]?.exitCode, 0)
})

test('plain resume fulfills the persisted conflict decision once across repeated crashes', async t => {
  const { repo, baseDirectory } = await conflictRepository(t)
  const selected = structuredClone(conflictPlan)
  selected.subtasks[1]!.writeSet.push('fallback.txt')
  const model = conflictAdapter()
  const reruns: string[] = []
  const adapter = { ...model, chat(request: ChatRequest): Promise<ChatResponse> {
    const message = request.messages?.find(item => item.role === 'user')
    const text = typeof message?.content === 'string' ? message.content : ''
    if (!text.includes('Conflict rerun:')) return model.chat(request)
    if (request.messages?.some(item => item.role === 'tool')) {
      return Promise.resolve({ usage, content: reportFor('fallback.txt'), complete: true, finishReason: 'stop' })
    }
    reruns.push(text)
    return Promise.resolve({ usage, toolCalls: [write('fallback.txt', 'resolved\n')], complete: true })
  } }
  const crashed = await orchestrate({
    repository: repo, goal: 'create both paths, with a fallback if they conflict', plan: selected, baseDirectory, adapter,
    decide: async () => 'rerun-serially', faults: crashAt('after-conflict-rerun-decision'),
  })
  assert.match(crashed.error!, /after-conflict-rerun-decision/)
  const before = await loadOrchestration(crashed.directory)
  assert.equal(before.state.attemptOrder.length, 2)
  const decision = Object.values(before.state.human)[0]!
  assert.equal(decision.response?.choice, 'rerun-serially')
  const [upstream] = before.state.integration!.applied
  assert.ok(upstream)
  const args = parseOrchestrateArgs(['resume', crashed.rootId])
  assert.equal(args.kind, 'resume')
  assert.deepEqual(args.retry, [])
  const resume = { rootId: args.rootId, retry: args.retry, skip: args.skip, baseDirectory, adapter }

  const planned = await resumeOrchestrate({ ...resume, faults: crashAt('after-attempt-planned') })
  assert.match(planned.error!, /after-attempt-planned/)
  const planState = (await loadOrchestration(crashed.directory)).state
  const rerunId = planState.attemptOrder.at(-1)!
  assert.equal(planState.attemptOrder.length, 3)
  assert.equal(planState.attempts[rerunId]?.status, 'planned')
  assert.equal(reruns.length, 0)

  const finished = await resumeOrchestrate({ ...resume, faults: crashAt('after-attempt-finished') })
  assert.match(finished.error!, /after-attempt-finished/)
  assert.equal((await loadOrchestration(crashed.directory)).state.attempts[rerunId]?.outcome, 'succeeded')
  assert.equal(reruns.length, 1)
  assert.ok(reruns[0]!.includes(`Base commit: ${upstream.commit}`))
  assert.ok(reruns[0]!.includes(`"requestId": "${decision.request.requestId}"`))
  assert.ok(reruns[0]!.includes(`"appliedCommit": "${upstream.commit}"`))

  const resumed = await resumeOrchestrate(resume)
  assert.equal(resumed.status, 'completed', resumed.error)
  assert.equal((await resumeOrchestrate(resume)).status, 'completed')
  const after = await loadOrchestration(resumed.directory)
  assert.equal(after.state.attemptOrder.length, 3)
  assert.equal(reruns.length, 1)
  assert.equal(after.events.filter(event => event.type === 'human/resolved').length, 1)
  assert.deepEqual(after.state.integrations.flatMap(item => item.applied.map(applied => applied.attemptId)), [upstream.attemptId, rerunId])
  assert.equal(await fs.readFile(path.join(resumed.directory, 'worktrees', 'integration', 'fallback.txt'), 'utf8'), 'resolved\n')
})

test('explicit resume skip suppresses an approved but unplanned conflict rerun', async t => {
  const { repo, baseDirectory } = await conflictRepository(t)
  const adapter = conflictAdapter()
  const crashed = await orchestrate({
    repository: repo, goal: 'create both paths', plan: conflictPlan, baseDirectory, adapter,
    decide: async () => 'rerun-serially', faults: crashAt('after-conflict-rerun-decision'),
  })
  const resumed = await resumeOrchestrate({ rootId: crashed.rootId, baseDirectory, adapter, skip: ['st-2'] })
  assert.equal(resumed.status, 'partial', resumed.error)
  const { state } = await loadOrchestration(resumed.directory)
  assert.equal(state.attemptOrder.length, 2)
  assert.equal(state.integrations.flatMap(item => item.applied).length, 1)
  assert.equal(Object.keys(state.human).length, 1)
})

test('the read-only planner can replace a plan file and its session stays inspectable', async t => {
  const { repo, baseDirectory } = await repository(t)
  const planned = `\`\`\`json\n${JSON.stringify(plan)}\n\`\`\``
  const adapter = {
    provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 100_000 } },
    chat: async (request: ChatRequest): Promise<ChatResponse> => {
      const text = `${request.system ?? ''}\n${(request.messages ?? []).map(message => typeof message.content === 'string' ? message.content : '').join('\n')}`
      if (text.includes('read-only planner')) return { usage, content: planned, complete: true, finishReason: 'stop' }
      const messages = request.messages ?? []
      return messages.some(message => message.role === 'tool')
        ? { usage, content: doneReport, complete: true, finishReason: 'stop' }
        : { usage, toolCalls: [write('src/a.txt', 'hello\n')], complete: true }
    },
  }
  const result = await orchestrate({
    repository: repo, goal: 'create src/a.txt', baseDirectory, adapter, model: 'scripted/test',
    maxWorkers: 1, approval: { writes: 'auto', bash: 'ask', approve: async () => true },
  })
  assert.equal(result.status, 'completed', result.error)
  const report = await loadOrchestration(result.directory)
  assert.equal(report.state.plan?.source, 'model')
  const plannerSessionId = report.state.plan?.plannerSessionId
  assert.ok(plannerSessionId)
  const inspection = await inspectSession(path.join(result.directory, 'sessions', 'planner', plannerSessionId!, 'events.jsonl'))
  assert.equal(inspection.integrity.complete, true)
  assert.equal(inspection.session.id, plannerSessionId)
})

test('a dirty working tree is refused before any orchestration state is created', async t => {
  const { repo, baseDirectory } = await repository(t)
  await fs.writeFile(path.join(repo, 'dirty.txt'), 'x')
  await assert.rejects(orchestrate(options(repo, baseDirectory, scripted([]))), /uncommitted change/)
  await assert.rejects(fs.stat(baseDirectory))
  await fs.rm(path.join(repo, 'dirty.txt'))
})

test('orchestrate CLI parser accepts plan files or the read-only planner and rejects ambiguous input', () => {
  const run = parseOrchestrateArgs(['run', '--task', 'do it', '--plan', 'p.json', '--verify', 'node check.mjs', '--max-workers', '3'])
  assert.equal(run.kind, 'run')
  if (run.kind === 'run') { assert.equal(run.task, 'do it'); assert.equal(run.maxWorkers, 3); assert.deepEqual(run.verifyCommands, ['node check.mjs']) }
  const planner = parseOrchestrateArgs(['run', '--task', 'do it'])
  assert.equal(planner.kind, 'run')
  if (planner.kind === 'run') assert.equal(planner.planPath, '')
  assert.throws(() => parseOrchestrateArgs(['run', '--task', 'a', '--task-file', 'b', '--plan', 'p']), /exactly one/)
  assert.throws(() => parseOrchestrateArgs(['run', '--task', 'a', '--plan', 'p', '--max-workers', '9']), /1\.\.4/)
  const resume = parseOrchestrateArgs(['resume', 'rt_00000000-0000-4000-8000-000000000001', '--accept-unknown-usage', '--retry', 'st-2', '--skip', 'st-3'])
  assert.equal(resume.kind, 'resume')
  if (resume.kind === 'resume') {
    assert.equal(resume.acceptUnknownUsage, true)
    assert.deepEqual(resume.retry, ['st-2'])
    assert.deepEqual(resume.skip, ['st-3'])
  }
  assert.throws(() => parseOrchestrateArgs(['resume']), /usage:/)
  assert.throws(() => parseOrchestrateArgs(['resume', 'rt_x', '--unknown']), /unknown orchestrate resume option/)
  assert.throws(() => parseOrchestrateArgs(['unknown']), /usage:/)
})
