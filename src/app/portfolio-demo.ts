import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { BudgetStop, CLI_BUDGET } from '../core/budget.js'
import { runCommand } from '../core/command-runner.js'
import type { ToolCall } from '../core/contracts.js'
import { assertToolProtocol } from '../core/context-runtime.js'
import { JsonlStore } from '../core/event-store.js'
import { git } from '../orchestration/git.js'
import { createHarness, type HarnessAdapter } from './create-harness.js'
import { writeTraceReport } from './trace-report.js'

const title = 'Restore the default timeout in both clients'
const task = 'The HTTP and queue clients share a timeout normalizer. Missing or blank settings must use the 30-second default, while explicit 0 must stay 0. Reproduce the gap, fix both callers, and verify the current patch.'
const helper = 'src/timeout.mjs'
const http = 'src/http.mjs'
const queue = 'src/queue.mjs'
const oldCheck = 'test/http.test.mjs'
const contractCheck = 'test/timeout-contract.test.mjs'
const originalHelper = `export function timeoutSeconds(value) {
  return value === undefined ? 30 : Number(value)
}
`
const fixedHelper = originalHelper.replace("value === undefined", "(value === undefined || (typeof value === 'string' && value.trim() === ''))")
const originalHttp = `import { timeoutSeconds } from './timeout.mjs'
export const requestTimeout = timeoutSeconds
`
const callerOnlyFix = `import { timeoutSeconds } from './timeout.mjs'
export const requestTimeout = value => timeoutSeconds(value === '' ? undefined : value)
`
const fixture = {
  [helper]: originalHelper,
  [http]: originalHttp,
  [queue]: `import { timeoutSeconds } from './timeout.mjs'
export const jobTimeout = timeoutSeconds
`,
  [oldCheck]: `import assert from 'node:assert/strict'
import { requestTimeout } from '../src/http.mjs'
assert.equal(requestTimeout(undefined), 30)
assert.equal(requestTimeout(''), 30)
assert.equal(requestTimeout('0'), 0)
console.log('PASS: HTTP regression examples')
`,
  [contractCheck]: `import assert from 'node:assert/strict'
import { requestTimeout } from '../src/http.mjs'
import { jobTimeout } from '../src/queue.mjs'
assert.equal(requestTimeout(''), 30, 'blank HTTP timeout')
assert.equal(jobTimeout(''), 30, 'blank queue timeout')
assert.equal(jobTimeout('0'), 0, 'explicit queue timeout')
console.log('PASS: HTTP and queue timeout contract')
`,
  '.gitattributes': '*.mjs text eol=lf\n',
}

// Outside the worktree and never passed to the scripted adapter. This exercises a
// larger input matrix than either versioned public command.
const oracle = `import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
for (const [file, name] of [['http', 'requestTimeout'], ['queue', 'jobTimeout']]) {
  const apply = (await import(pathToFileURL(path.join(process.argv[2], 'src', file + '.mjs')).href))[name]
  for (const [input, expected] of [[undefined, 30], ['', 30], [' \\t', 30], [0, 0], ['0', 0], [12, 12], ['12', 12]]) {
    assert.equal(apply(input), expected, file + ' input ' + JSON.stringify(input))
  }
}
console.log('PASS: both clients preserve defaults and explicit values (14 assertions)')
`

const choice = (toolCallId: string, name: string, args: ToolCall['arguments']): ToolCall =>
  ({ id: toolCallId, name, arguments: args })
const reads = (id: string, file: string) => choice(id, 'read_file', { path: file })
const edits = (id: string, file: string, oldText: string, newText: string) =>
  choice(id, 'edit_file', { path: file, oldText, newText })
const checks = (id: string, file: string, sources: string[]) =>
  choice(id, 'bash', { command: `node ${file}`, verification: { files: [...sources, file] } })

const steps = [
  reads('read-http', http),
  edits('edit-http-only', http, originalHttp, callerOnlyFix),
  checks('public-green', oldCheck, [http, helper]),
  checks('contract-red', contractCheck, [http, queue, helper]),
  reads('read-shared', helper),
  edits('fix-shared', helper, originalHelper, fixedHelper),
  edits('remove-http-workaround', http, callerOnlyFix, originalHttp),
  checks('contract-green', contractCheck, [http, queue, helper]),
  checks('public-green-current', oldCheck, [http, helper]),
]
const model = 'scripted/trace-demo'
const policy = { ...CLI_BUDGET, auto: false, maxModelRequests: 5, maxOutputTokens: 1024, minimumOutputTokens: 1 }

function scriptedAdapter(): HarnessAdapter {
  return {
    provider: 'scripted', model: 'trace-demo',
    capabilities: { 'trace-demo': { contextWindowTokens: 100_000 } },
    async chat({ messages = [] }) {
      assertToolProtocol(messages)
      const next = steps.find(step => !messages.some(message => message.role === 'tool'
        && message.tool_call_id === step.id && !/skipped after max_steps/.test(message.content ?? '')))
      return next ? { toolCalls: [next] } : { content: 'Fixed the shared timeout normalizer and reran both public checks.', complete: true }
    },
  }
}

async function evaluate(oraclePath: string, workspace: string) {
  const run = await runCommand({
    executable: process.execPath, args: [oraclePath, workspace], command: 'node independent-timeout-check.mjs <workspace>',
    cwd: path.dirname(oraclePath), signal: AbortSignal.timeout(15_000), timeoutMs: 15_000, maxCaptureBytes: 8_192,
  })
  assert.equal(run.status, 'exited', run.error ?? run.stderr.text.trim())
  return { exitCode: run.exitCode, output: run.stdout.text.trim(), error: run.stderr.text.trim() }
}

async function execute(directory: string) {
  const workspace = path.join(directory, 'workspace')
  const sessions = path.join(directory, 'sessions')
  const oraclePath = path.join(directory, 'independent-timeout-check.mjs')
  for (const [name, contents] of Object.entries(fixture)) {
    const file = path.join(workspace, name)
    await fs.mkdir(path.dirname(file), { recursive: true })
    await fs.writeFile(file, contents)
  }
  await fs.writeFile(oraclePath, oracle)
  await git(workspace, ['init', '--quiet', '--template='])
  await git(workspace, ['add', '--', ...Object.keys(fixture)])
  await git(workspace, ['-c', 'core.hooksPath=.git/no-hooks', '-c', 'commit.gpgSign=false', '-c', 'user.name=Trace Demo', '-c', 'user.email=trace-demo@localhost', 'commit', '--quiet', '-m', 'Fixture before fix'])

  const make = () => createHarness({
    workspace, profile: 'coding', autoApprove: true, projectContext: false, toolOutput: false, adapter: scriptedAdapter(),
  })
  const first = await make()
  let sessionId: string
  try {
    const session = first.root.sessions.create({ source: 'scripted-demo', workspace })
    sessionId = session.id
    first.root.sessions.attachStore(sessionId, await JsonlStore.open(sessions, sessionId))
    const agent = first.root.agents.create({ sessionId, model, loop: first.root.agentLoop, budget: policy })
    await assert.rejects(agent.send(task), (error: unknown) => error instanceof BudgetStop && error.reason === 'max_steps')
  } finally {
    try { await first.root.sessions.close() } finally { await first.dispose() }
  }

  const wrongPatch = await evaluate(oraclePath, workspace)
  assert.equal(wrongPatch.exitCode, 1)
  assert.match(wrongPatch.error, /AssertionError/)
  assert.equal(await fs.readFile(path.join(workspace, helper), 'utf8'), originalHelper)
  assert.equal(await fs.readFile(path.join(workspace, http), 'utf8'), callerOnlyFix)

  const second = await make()
  try {
    const store = await JsonlStore.open(sessions, sessionId)
    try { await second.root.sessions.restore(store, workspace) } catch (error) { await store.close(); throw error }
    const restored = second.root.sessions.latestRun(sessionId)
    assert.ok(restored)
    assert.equal(restored.status, 'max_steps')
    assert.equal(restored.counters.modelRequests, 5)

    const agent = second.root.agents.create({ sessionId, model, loop: second.root.agentLoop, budget: policy })
    await agent.continue({ budget: { ...policy, maxModelRequests: 8 } })
    const resumed = second.root.sessions.latestRun(sessionId)
    assert.ok(resumed)
    assert.equal(resumed.status, 'completed')
    assert.equal(resumed.taskId, restored.taskId)
    assert.equal(resumed.previousRunId, restored.runId)
    await second.root.sessions.flush(sessionId)
    const events = second.root.sessions.confirmedEvents(sessionId)
    const starts = events.filter(event => event.type === 'tool/start')
    const toolIds = starts.map(event => event.data.toolCallId)
    const replayedTools = toolIds.length - new Set(toolIds).size
    assert.deepEqual(toolIds, steps.map(step => step.id), 'all tools dispatched exactly once in scripted order')
    assert.equal(starts.find(event => event.data.toolCallId === 'read-shared')?.runId, resumed.runId)
    const attempted = events.find(event => event.type === 'tool/result' && event.data.toolCallId === 'read-shared' && event.runId === restored.runId)
    assert.equal(attempted?.type === 'tool/result' ? attempted.data.status : undefined, 'skipped')

    const checkEvidence = (id: string, exitCode: number) => {
      const start = events.find(event => event.type === 'verification/start' && event.data.toolCallId === id)
      assert.ok(start?.type === 'verification/start')
      const result = events.find(event => event.type === 'verification/result' && event.data.verificationId === start.data.verificationId)
      assert.ok(result?.type === 'verification/result')
      assert.equal(result.data.commandResult.status, 'exited')
      assert.equal(result.data.commandResult.exitCode, exitCode, result.data.commandResult.stderr.text.trim())
      assert.ok(start.data.files.every((before, i) => before.hash && before.hash === result.data.files[i]?.hash))
      return { id, seq: result.seq, exitCode, files: start.data.files.map(({ path: file, hash }) => ({ path: file, hash })) }
    }
    const publicGreen = checkEvidence('public-green', 0)
    const reproduction = checkEvidence('contract-red', 1)
    const currentContract = checkEvidence('contract-green', 0)
    const currentPublic = checkEvidence('public-green-current', 0)
    assert.notEqual(publicGreen.files.find(file => file.path === helper)?.hash, currentPublic.files.find(file => file.path === helper)?.hash)
    const accepted = await evaluate(oraclePath, workspace)
    assert.equal(accepted.exitCode, 0, accepted.error)
    const changed = await git(workspace, ['status', '--porcelain=v1', '--untracked-files=all'])
    assert.deepEqual(changed.trimEnd().split(/\r?\n/), [` M ${helper}`])

    const evidence = {
      model, sessionId, taskId: resumed.taskId,
      runs: [restored, resumed].map(run => ({ runId: run.runId, previousRunId: run.previousRunId ?? null, status: run.status, counters: run.counters })),
      toolDispatches: starts.length, replayedTools,
      checks: [publicGreen, reproduction, currentContract, currentPublic],
      independent: { callerOnly: { exitCode: wrongPatch.exitCode }, final: accepted },
      changedPaths: [helper],
    }
    const eventsPath = path.join(sessions, sessionId, 'events.jsonl')
    const reportPath = path.join(directory, 'trace.html')
    const evidencePath = path.join(directory, 'evidence.json')
    const patchPath = path.join(directory, 'patch.diff')
    await fs.writeFile(evidencePath, JSON.stringify(evidence, null, 2) + '\n')
    await fs.writeFile(patchPath, await git(workspace, ['diff', '--no-ext-diff', '--no-textconv', 'HEAD', '--', helper]))
    await writeTraceReport(eventsPath, reportPath, { source: 'scripted', title, showDetails: true })
    return { passed: true as const, directory, workspace, eventsPath, reportPath, evidencePath, patchPath, evidence }
  } finally {
    try { await second.root.sessions.close() } finally { await second.dispose() }
  }
}

export async function runPortfolioDemo() {
  const directory = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'mini-dsh-trace-demo-')))
  try {
    return await execute(directory)
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    throw new Error(`Trace demo failed. Inspect artifacts in ${directory}.\n${reason}`, { cause: error })
  }
}

export function printPortfolioDemo(result: Awaited<ReturnType<typeof runPortfolioDemo>>) {
  const { evidence } = result
  console.log('mini-dsh trace demo | scripted model, real Git and Harness tools, offline')
  console.log(`Caller-only fix: narrow public exit ${evidence.checks[0].exitCode}, two-client reproduction exit ${evidence.checks[1].exitCode}, independent exit ${evidence.independent.callerOnly.exitCode}`)
  console.log(`Run: ${evidence.runs[0].status} after ${evidence.runs[0].counters.modelRequests} requests → reopened and continued → ${evidence.runs[1].status} (same task, ${evidence.replayedTools} replayed tools)`)
  console.log(`Shared fix: two-client reproduction exit ${evidence.checks[2].exitCode}, independent exit ${evidence.independent.final.exitCode}. ${evidence.independent.final.output}`)
  console.log(`Trace Viewer: ${result.reportPath}`)
  console.log(`JSONL: ${result.eventsPath}`)
  console.log(`Evidence: ${result.evidencePath}`)
  console.log(`Git patch: ${result.patchPath}`)
}
