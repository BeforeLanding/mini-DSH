import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import type { ChatRequest, ChatResponse, ToolCall } from '../src/core/contracts.js'
import { commitAll, git, headCommit, readCommit, stageAll, statusPorcelain } from '../src/orchestration/git.js'
import { orchestrate, resumeOrchestrate } from '../src/orchestration/orchestrator.js'
import { crashAt, SimulatedCrash } from '../src/orchestration/faults.js'
import { formatOrchestration, inspectDecision, loadOrchestration } from '../src/orchestration/inspect.js'
import type { PlanInput } from '../src/orchestration/contracts.js'
import { diagnoseOrchestration } from './orchestration-diagnostics.js'

const usage = { inputTokens: 100, outputTokens: 10, totalTokens: 110, source: 'provider' as const, uncertain: false }
let nextCall = 0
const write = (target: string, content: string): ToolCall => ({ id: `recover-call-${++nextCall}`, name: 'write_file', arguments: { path: target, content } })
const report = (target: string) => `\`\`\`json\n${JSON.stringify({ status: 'done', summary: `wrote ${target}`, uncertainties: [], sources: [{ path: target }] })}\n\`\`\``
const plan = (subtasks: PlanInput['subtasks']): PlanInput => ({ version: 1, rationale: 'recovery fixture', subtasks })
const single: PlanInput = plan([{ id: 'st-1', title: 'write a', objective: 'create src/a.txt', writeSet: ['src/a.txt'], acceptance: { commands: ['node check-a.mjs'] } }])
const pair: PlanInput = plan([
  { id: 'st-1', title: 'write a', objective: 'create src/a.txt', writeSet: ['src/a.txt'], acceptance: { commands: ['node check-a.mjs'] } },
  { id: 'st-2', title: 'write b', objective: 'create src/b.txt', writeSet: ['src/b.txt'], acceptance: { commands: ['node check-b.mjs'] } },
])
async function repository(t: import('node:test').TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'orch-recover-'))
  t.after(async () => { await fs.rm(root, { recursive: true, force: true }) })
  const repo = path.join(root, 'repo')
  await fs.mkdir(repo)
  await git(repo, ['init', '--quiet'])
  await git(repo, ['config', 'core.autocrlf', 'false'])
  for (const name of ['a', 'b'])
    await fs.writeFile(path.join(repo, `check-${name}.mjs`), `import fs from 'node:fs'\nconst text = fs.readFileSync(new URL('./src/${name}.txt', import.meta.url), 'utf8')\nif (text !== '${name}\\n') { console.error('FAIL'); process.exit(1) }\nconsole.log('PASS')\n`)
  await fs.writeFile(path.join(repo, 'base.txt'), 'base\n')
  await stageAll(repo)
  const baseCommit = await commitAll(repo, 'initial')
  return { root, repo, baseCommit, baseDirectory: path.join(root, 'orch') }
}
function scripted(calls: { count: number }) {
  const writes: Record<string, [string, string]> = { 'st-1': ['src/a.txt', 'a\n'], 'st-2': ['src/b.txt', 'b\n'] }
  return {
    provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 100_000 } },
    chat: async (request: ChatRequest): Promise<ChatResponse> => {
      calls.count++
      const text = (request.messages ?? []).map(message => typeof message.content === 'string' ? message.content : '').join('\n')
      const id = text.includes('Subtask st-2') ? 'st-2' : 'st-1'
      const [target, content] = writes[id]!
      return (request.messages ?? []).some(message => message.role === 'tool')
        ? { usage, content: report(target), complete: true, finishReason: 'stop' }
        : { usage, toolCalls: [write(target, content)], complete: true }
    },
  }
}
function runOptions(repo: string, baseDirectory: string, adapter: ReturnType<typeof scripted>, selected: PlanInput, extra: Record<string, unknown> = {}) {
  return {
    repository: repo, goal: 'write the files', plan: selected, baseDirectory, adapter, model: 'scripted/test',
    maxWorkers: 2, approval: { writes: 'auto' as const, bash: 'ask' as const, approve: async () => true }, ...extra,
  }
}
function resumeOptions(baseDirectory: string, adapter: ReturnType<typeof scripted>, extra: Record<string, unknown> = {}) {
  return {
    baseDirectory, adapter, model: 'scripted/test',
    approval: { writes: 'auto' as const, bash: 'ask' as const, approve: async () => true }, ...extra,
  }
}
async function worktreeCount(directory: string) {
  return (await fs.readdir(path.join(directory, 'worktrees')).catch(() => [] as string[]))
    .filter(name => name.startsWith('at_')).length
}

test('a completed worker run is adopted after a crash instead of being re-executed', async t => {
  const { repo, baseDirectory, baseCommit } = await repository(t)
  const calls = { count: 0 }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, scripted(calls), single, { faults: crashAt('after-worker-run') }))
  assert.equal(crashed.status, 'failed')
  let reportState = await loadOrchestration(crashed.directory)
  assert.equal(reportState.state.finished, undefined)
  assert.equal(reportState.state.attempts[reportState.state.attemptOrder[0]!]?.status, 'running')
  const callsAtCrash = calls.count
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, scripted(calls)), rootId: crashed.rootId })
  assert.equal(resumed.status, 'completed', resumed.error)
  assert.equal(calls.count, callsAtCrash, 'resume must adopt the completed run without provider calls')
  reportState = await loadOrchestration(resumed.directory)
  assert.equal(reportState.state.attemptOrder.length, 1)
  assert.equal(reportState.state.attempts[reportState.state.attemptOrder[0]!]?.outcome, 'succeeded')
  assert.equal(reportState.state.attempts[reportState.state.attemptOrder[0]!]?.reportValid, undefined)
  assert.equal(await worktreeCount(resumed.directory), 1)
  assert.equal(reportState.state.verifications[0]?.exitCode, 0)
  assert.equal(await headCommit(repo), baseCommit)
  assert.deepEqual(await statusPorcelain(repo), [])
})

test('inspect distinguishes valid empty and invalid worker reports without changing the code verdict', async t => {
  const { repo, baseDirectory } = await repository(t)
  const model = scripted({ count: 0 })
  const adapter = {
    ...model,
    async chat(request: ChatRequest): Promise<ChatResponse> {
      const response = await model.chat(request)
      if (response.toolCalls?.length) return response
      return { ...response, content: response.content === report('src/a.txt') ? '```json\n{"status":"done","summary":""}\n```' : 'missing JSON' }
    },
  }
  const result = await orchestrate(runOptions(repo, baseDirectory, adapter, pair))
  assert.equal(result.status, 'completed', result.error)
  const { state, totals, events, logPath, rootId } = await loadOrchestration(result.directory)
  const attempts = Object.values(state.attempts)
  assert.equal(attempts.find(attempt => attempt.subtaskId === 'st-1')?.reportValid, true)
  assert.equal(attempts.find(attempt => attempt.subtaskId === 'st-2')?.reportValid, false)
  assert.ok(attempts.every(attempt => attempt.outcome === 'succeeded' && attempt.summary === undefined))
  const rendered = formatOrchestration({ logPath, rootId, state, totals, events: events.length })
  assert.match(rendered, /st-1[^\n]+report=valid/)
  assert.match(rendered, /st-2[^\n]+report=invalid/)
})

test('a crash after cherry-pick replays the integration from its recorded base', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, scripted(calls), single, { faults: crashAt('after-cherry-pick') }))
  const callsAtCrash = calls.count
  let state = await loadOrchestration(crashed.directory)
  assert.equal(state.state.integration?.status, 'started')
  assert.equal(state.state.integration?.applied.length, 0)
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, scripted(calls)), rootId: crashed.rootId })
  assert.equal(resumed.status, 'completed', resumed.error)
  assert.equal(calls.count, callsAtCrash)
  state = await loadOrchestration(resumed.directory)
  assert.equal(state.state.integrations.length, 2)
  assert.equal(state.state.integrations[0]?.status, 'finished')
  assert.deepEqual(state.state.integrations[1]?.applied.map(item => state.state.attempts[item.attemptId]?.subtaskId), ['st-1'])
  assert.equal(state.state.verifications[0]?.exitCode, 0)
})

async function crashDuringSecondPick(t: import('node:test').TestContext) {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const adapter = scripted(calls)
  let picks = 0
  const crashed = await orchestrate({
    ...runOptions(repo, baseDirectory, adapter, pair),
    faults: { checkpoint(point) { if (point === 'after-cherry-pick' && ++picks === 2) throw new SimulatedCrash(point) } },
  })
  const { state } = await loadOrchestration(crashed.directory)
  if (state.integration?.status !== 'started') await diagnoseOrchestration(t, crashed.directory)
  assert.equal(state.integration?.status, 'started')
  assert.equal(state.integration.applied.length, 1)
  return { repo, calls, crashed, integration: state.integration, options: { ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId } }
}

test('recovery retains the recorded SHA and removes an unrecorded pick, including after a second crash', async t => {
  const { calls, crashed, integration, options } = await crashDuringSecondPick(t)
  const worktree = path.join(crashed.directory, 'worktrees', 'integration')
  const recorded = integration.applied[0]!
  const callsAtCrash = calls.count
  assert.notEqual(await headCommit(worktree), recorded.commit)
  await fs.access(path.join(worktree, 'src', 'b.txt'))

  const interrupted = await resumeOrchestrate({ ...options, faults: crashAt('after-integration-restore') })
  assert.match(interrupted.error!, /after-integration-restore/)
  assert.equal(await headCommit(worktree), recorded.commit)
  await assert.rejects(fs.access(path.join(worktree, 'src', 'b.txt')), { code: 'ENOENT' })
  assert.equal((await loadOrchestration(crashed.directory)).state.integration?.status, 'started')

  const resumed = await resumeOrchestrate(options)
  assert.equal(resumed.status, 'completed', resumed.error)
  assert.equal(calls.count, callsAtCrash)
  const { state } = await loadOrchestration(resumed.directory)
  assert.equal(state.integrations[0]?.head, recorded.commit)
  assert.deepEqual(state.integrations[0]?.applied, [recorded])
  assert.equal(state.integrations[1]?.applied.length, 1)
})

test('a recorded merge commit blocks recovery before touching the integration worktree', async t => {
  const { repo, crashed, integration, options } = await crashDuringSecondPick(t)
  const worktree = path.join(crashed.directory, 'worktrees', 'integration')
  const previousHead = await headCommit(worktree)
  const recorded = integration.applied[0]!
  const commit = await readCommit(repo, recorded.commit)
  const merge = (await git(repo, [
    '-c', 'user.name=fixture', '-c', 'user.email=fixture@example.com', 'commit-tree', commit.tree,
    '-p', integration.baseCommit, '-p', recorded.sourceCommit, '-m', commit.message,
  ])).trim()
  const log = path.join(crashed.directory, 'orchestration.jsonl')
  const contents = await fs.readFile(log, 'utf8')
  await fs.writeFile(log, contents.replace(`"commit":"${recorded.commit}"`, `"commit":"${merge}"`))

  const blocked = await resumeOrchestrate(options)
  assert.equal(blocked.status, 'needs_human', blocked.error)
  assert.ok(blocked.error?.includes(recorded.attemptId))
  assert.equal(await headCommit(worktree), previousHead)
  assert.equal((await loadOrchestration(crashed.directory)).state.integration?.status, 'started')
  assert.equal(await fs.readFile(log, 'utf8'), contents.replace(`"commit":"${recorded.commit}"`, `"commit":"${merge}"`))
})

test('a planned attempt is started in place after a crash before attempt/started', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, scripted(calls), single, { faults: crashAt('after-attempt-planned') }))
  assert.equal(calls.count, 0)
  let state = await loadOrchestration(crashed.directory)
  assert.equal(state.state.attempts[state.state.attemptOrder[0]!]?.status, 'planned')
  assert.equal(inspectDecision(state.state)?.startedAttempts, 0)
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, scripted(calls)), rootId: crashed.rootId })
  if (resumed.status !== 'completed') await diagnoseOrchestration(t, resumed.directory)
  assert.equal(resumed.status, 'completed', resumed.error)
  state = await loadOrchestration(resumed.directory)
  assert.equal(state.state.attemptOrder.length, 1)
  assert.equal(state.state.attempts[state.state.attemptOrder[0]!]?.status, 'finished')
  assert.equal(inspectDecision(state.state)?.startedAttempts, 1)
  assert.equal(await worktreeCount(resumed.directory), 1)
  assert.ok(calls.count > 0)
})

test('a crash after integration/started re-applies the successful attempt in a new cycle', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, scripted(calls), single, { faults: crashAt('after-integration-started') }))
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, scripted(calls)), rootId: crashed.rootId })
  assert.equal(resumed.status, 'completed', resumed.error)
  const state = await loadOrchestration(resumed.directory)
  assert.equal(state.state.integrations.length, 2)
  assert.deepEqual(state.state.integrations[1]?.applied.map(item => state.state.attempts[item.attemptId]?.subtaskId), ['st-1'])
  assert.equal(state.state.verifications[0]?.exitCode, 0)
})

test('a crash after a verification command re-runs it because no evidence was recorded', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, scripted(calls), single, { faults: crashAt('after-verify-command') }))
  let state = await loadOrchestration(crashed.directory)
  assert.equal(state.state.verifications.length, 0)
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, scripted(calls)), rootId: crashed.rootId })
  assert.equal(resumed.status, 'completed', resumed.error)
  state = await loadOrchestration(resumed.directory)
  assert.equal(state.state.verifications.length, 1)
  assert.equal(state.state.verifications[0]?.exitCode, 0)
})

test('resume blocks an integration checkout changed without a new commit', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const adapter = scripted(calls)
  const crashed = await orchestrate(runOptions(repo, baseDirectory, adapter, single, { faults: crashAt('after-integration-finished') }))
  const integration = path.join(crashed.directory, 'worktrees', 'integration')
  await fs.writeFile(path.join(integration, 'src', 'a.txt'), 'changed after commit\n')
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId })
  assert.equal(resumed.status, 'needs_human', resumed.error)
  assert.match(resumed.error ?? '', /candidate.*worktree/i)
  assert.equal(await fs.readFile(path.join(integration, 'src', 'a.txt'), 'utf8'), 'changed after commit\n')
  assert.equal((await loadOrchestration(resumed.directory)).state.verifications.length, 0)
})

test('recorded verification is reusable after a crash only if the integration checkout still matches', async t => {
  for (const drift of ['none', 'file', 'head'] as const) {
    const { repo, baseDirectory } = await repository(t)
    const adapter = scripted({ count: 0 })
    const crashed = await orchestrate(runOptions(repo, baseDirectory, adapter, single, { faults: crashAt('after-verification-recorded') }))
    const integration = path.join(crashed.directory, 'worktrees', 'integration')
    const before = await loadOrchestration(crashed.directory)
    assert.equal(before.state.verifications[0]?.binding, 'checked')
    assert.equal(before.state.finished, undefined)
    if (drift === 'file') await fs.writeFile(path.join(integration, 'src', 'a.txt'), 'changed after evidence\n')
    if (drift === 'head') await git(integration, ['-c', 'user.name=fixture', '-c', 'user.email=fixture@example.com', 'commit', '--allow-empty', '-qm', 'same tree, different head'])
    const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId, faults: crashAt('before-verification') })
    assert.equal(resumed.status, drift === 'none' ? 'completed' : 'needs_human', resumed.error)
    if (drift !== 'none') assert.match(resumed.error ?? '', /candidate worktree/)
    assert.deepEqual((await loadOrchestration(resumed.directory)).state.verifications, before.state.verifications)
  }
})

test('an unbound historical verification remains readable and is replaced as a decision input', async t => {
  const { repo, baseDirectory } = await repository(t)
  const adapter = scripted({ count: 0 })
  const crashed = await orchestrate(runOptions(repo, baseDirectory, adapter, single, { faults: crashAt('after-verification-recorded') }))
  const { logPath, events } = await loadOrchestration(crashed.directory)
  const legacy = events.map(event => event.type === 'verification/finished' ? { ...event, data: { ...event.data, exitCode: 1, binding: undefined } } : event)
  await fs.writeFile(logPath, legacy.map(event => JSON.stringify(event) + '\n').join(''))
  const resumed = await resumeOrchestrate({ ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId })
  assert.equal(resumed.status, 'completed', resumed.error)
  const after = await loadOrchestration(resumed.directory)
  assert.deepEqual(after.state.verifications.map(item => item.binding), [undefined, 'checked'])
})

test('an in-flight provider call becomes unknown usage and an interrupted sibling needs a human decision', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  let blocked!: () => void
  const blockedPromise = new Promise<void>(resolve => { blocked = resolve })
  let blockedOnce = false
  const writes: Record<string, [string, string]> = { 'st-1': ['src/a.txt', 'a\n'], 'st-2': ['src/b.txt', 'b\n'] }
  const adapter = {
    provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 100_000 } },
    chat: async (request: ChatRequest): Promise<ChatResponse> => {
      calls.count++
      const text = (request.messages ?? []).map(message => typeof message.content === 'string' ? message.content : '').join('\n')
      const id = text.includes('Subtask st-2') ? 'st-2' : 'st-1'
      const [target, content] = writes[id]!
      const hasTool = (request.messages ?? []).some(message => message.role === 'tool')
      if (id === 'st-2' && !hasTool && !blockedOnce) {
        blockedOnce = true
        blocked()
        await new Promise<void>(() => {})
      }
      if (id === 'st-1' && hasTool) await blockedPromise
      return hasTool
        ? { usage, content: report(target), complete: true, finishReason: 'stop' }
        : { usage, toolCalls: [write(target, content)], complete: true }
    },
  }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, adapter, pair, { faults: crashAt('after-worker-run') }))
  let state = await loadOrchestration(crashed.directory)
  assert.ok(Object.values(state.state.ledger.reservations).some(item => item.status === 'unknown' && item.cause === 'crash'))
  const callsAtCrash = calls.count
  const refused = await resumeOrchestrate({ ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId })
  assert.equal(refused.status, 'needs_human')
  state = await loadOrchestration(refused.directory)
  assert.ok(Object.values(state.state.human).some(item => item.request.kind === 'budget_extension' && !item.response))
  const accepted = await resumeOrchestrate({ ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId, acceptUnknownUsage: true })
  assert.equal(accepted.status, 'needs_human')
  state = await loadOrchestration(accepted.directory)
  const interrupted = state.state.attemptOrder.map(id => state.state.attempts[id]!).find(item => item.status === 'interrupted')
  assert.equal(interrupted?.unknownSideEffects, true)
  assert.ok(Object.values(state.state.human).some(item => item.request.kind === 'unknown_side_effects' && !item.response))
  assert.equal(calls.count, callsAtCrash, 'adoption must not call the provider again')
  const retried = await resumeOrchestrate({
    ...resumeOptions(baseDirectory, adapter), rootId: crashed.rootId, acceptUnknownUsage: true, retry: ['st-2'],
  })
  assert.equal(retried.status, 'completed', retried.error)
  state = await loadOrchestration(retried.directory)
  assert.equal(state.state.attempts[interrupted!.attemptId]?.outcome, 'interrupted')
  assert.equal(state.state.finished?.status, 'completed')
  assert.equal(state.state.verifications[0]?.exitCode, 0)
})

test('resume refuses an incomplete orchestration log tail without touching it', async t => {
  const { repo, baseDirectory } = await repository(t)
  const calls = { count: 0 }
  const crashed = await orchestrate(runOptions(repo, baseDirectory, scripted(calls), single))
  assert.equal(crashed.status, 'completed')
  const log = path.join(crashed.directory, 'orchestration.jsonl')
  const before = await fs.readFile(log, 'utf8')
  await fs.appendFile(log, '{"v":1,"rootId":')
  await assert.rejects(
    resumeOrchestrate({ ...resumeOptions(baseDirectory, scripted(calls)), rootId: crashed.rootId }),
    /incomplete orchestration JSONL tail/,
  )
  assert.equal((await fs.readFile(log, 'utf8')).startsWith(before), true)
})
