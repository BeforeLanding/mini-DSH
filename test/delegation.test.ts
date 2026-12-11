import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { createHarness } from '../src/app/create-harness.js'
import { JsonlStore, parseLog } from '../src/core/event-store.js'
import { contentHash } from '../src/core/content-hash.js'
import { inspectSession } from '../src/core/session-inspect.js'
import { boundDelegationBatch, delegationLimits, parseChildFindings } from '../src/core/delegation-contracts.js'
import { estimateText } from '../src/core/token-estimator.js'
import type { ChatRequest, ChatResponse } from '../src/core/contracts.js'
import type { DelegationBatch } from '../src/core/delegation-contracts.js'

const usage = { inputTokens: 100, outputTokens: 2, totalTokens: 102, source: 'provider' as const, uncertain: false }
const task = (role: 'analyst' | 'test_designer' = 'analyst') => ({ role, objective: 'Investigate the entry module', contextRefs: ['entry.ts'], outputFocus: 'Module behavior and boundary cases' })
const marker = '```'
const fenced = (payload: string, newline = '\n', tag = 'json') => [marker + tag, payload, marker].join(newline)

test('parseChildFindings accepts bare JSON and one LF or CRLF fence', () => {
  const result = { findings: [], unresolved: ['查阅包含三个反引号 ``` 的示例'] }
  for (const newline of ['\n', '\r\n']) {
    const payload = JSON.stringify(result, null, 2).replace(/\n/g, newline)
    assert.deepEqual(parseChildFindings(payload, delegationLimits()), result)
    for (const tag of ['', 'json']) {
      assert.deepEqual(parseChildFindings(`${newline}  ${fenced(payload, newline, tag)}  ${newline}`, delegationLimits()), result)
    }
  }
})

test('parseChildFindings rejects multiple fences, fence-external prose and raw responses over either limit', () => {
  const payload = JSON.stringify({ findings: [], unresolved: ['待确认'] })
  for (const newline of ['\n', '\r\n']) {
    const block = fenced(payload, newline)
    for (const response of [
      `${block}${newline}${block}`, `${block}${newline}  ${block}`,
      `Explanation${newline}${block}`, `${block}${newline}Explanation`,
      fenced(payload, newline, 'typescript'), fenced(`${payload}${newline}  ${marker}  `, newline),
    ]) {
      assert.throws(() => parseChildFindings(response, delegationLimits()), /invalid child result fence|JSON|Unexpected/)
    }
    assert.throws(() => parseChildFindings(block, delegationLimits({ maxResultBytes: Buffer.byteLength(payload) })), /child result limit exceeded/)
    assert.throws(() => parseChildFindings(block, delegationLimits({ maxResultTokens: estimateText(payload) })), /child result limit exceeded/)
  }
})

test('delegate_tasks runs two read-only workers, queues additional children, accounts the shared budget and publishes parent-owned evidence', { timeout: 15000 }, async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'delegate-harness-')), workspace = path.join(directory, 'project'), teams = path.join(directory, 'teams')
  const detail = 'export const detail = true'
  await fs.mkdir(workspace)
  await fs.writeFile(path.join(workspace, 'entry.ts'), "export { detail } from './detail.js'")
  await fs.writeFile(path.join(workspace, 'detail.ts'), detail)
  let rootCalls = 0, providerCalls = 0, active = 0, peak = 0
  let enterBoth!: () => void; const both = new Promise<void>(resolve => { enterBoth = resolve })
  const batches: DelegationBatch[] = [], errors: string[] = []
  const adapter = { provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 1_000_000 } }, chat: async (request: ChatRequest): Promise<ChatResponse> => {
    providerCalls++
    const child = /You are a read-only (?:analyst|test_designer)/.test(request.system ?? '')
    if (child) {
      const tools = request.tools!.map(schema => schema.function.name)
      assert.ok(!tools.includes('bash')); assert.ok(!tools.includes('write_file')); assert.ok(!tools.includes('delegate_tasks'))
      const messages = request.messages ?? []
      const reads = messages.filter(message => message.role === 'tool').length
      if (reads === 0) {
        const assignment = JSON.stringify(messages.at(-1)?.content)
        assert.match(assignment, /entry\.ts/)
        assert.match(assignment, /glob, grep, and read_file/)
        assert.doesNotMatch(assignment, /detail\.ts/)
        active++; peak = Math.max(peak, active); if (active === 2) enterBoth()
        await both; active--
        return { usage, toolCalls: [{ id: 'child-glob', name: 'glob', arguments: { pattern: '*.ts' } }] }
      }
      const lastResult = JSON.stringify(messages.at(-1)?.content)
      if (reads === 1) {
        assert.match(lastResult, /detail\.ts/)
        return { usage, toolCalls: [{ id: 'child-grep', name: 'grep', arguments: { query: 'export const detail', pattern: '*.ts' } }] }
      }
      if (reads === 2) {
        assert.match(lastResult, /detail\.ts/)
        return { usage, toolCalls: [{ id: 'child-read', name: 'read_file', arguments: { path: 'detail.ts' } }] }
      }
      assert.match(lastResult, /export const detail = true/)
      return { usage, content: JSON.stringify({ findings: [{ kind: 'observation', text: 'The detail exports true.', evidence: [{ path: 'detail.ts', contentSha256: contentHash(detail), line: 1 }] }], unresolved: [] }) }
    }
    if (rootCalls++ === 0) {
      const description = request.tools?.find(schema => schema.function.name === 'delegate_tasks')?.function.description ?? ''
      assert.match(description, /a few entry anchors.*parent already read with read_file/)
      assert.match(description, /glob, grep, and read_file/)
      assert.match(request.system ?? '', /already observed via read_file in the current task/)
      return { usage, toolCalls: [{ id: 'parent-read', name: 'read_file', arguments: { path: 'entry.ts' } }] }
    }
    if (rootCalls === 2) return { usage, toolCalls: [{ id: 'team', name: 'delegate_tasks', arguments: { tasks: [task(), task('test_designer'), task(), task('test_designer')] } }] }
    if (rootCalls === 3) return { usage, toolCalls: [{ id: 'too-many', name: 'delegate_tasks', arguments: { tasks: [task()] } }] }
    return { usage, content: 'Investigations collected; main agent retains edit and verification responsibility.' }
  } }
  const h = await createHarness({ workspace, profile: 'coding', adapter, delegation: { mode: 'read-only', directory: teams } })
  t.after(async () => { await h.root.sessions.close(); await h.dispose(); await fs.rm(directory, { recursive: true, force: true }) })
  const session = h.root.sessions.create({ workspace }), logs = path.join(directory, 'logs'), store = await JsonlStore.open(logs, session.id)
  h.root.sessions.attachStore(session.id, store)
  const agent = h.root.agents.create({ sessionId: session.id, model: 'scripted/test', loop: h.root.agentLoop })
  await agent.send('Investigate module responsibilities and tests.', { onToolResult(result) { if (result.name === 'delegate_tasks') { if (result.isError) errors.push(result.renderedContent); else batches.push(result.value as DelegationBatch) } } })
  assert.equal(peak, 2); assert.equal(batches.length, 1); assert.equal(batches[0].results.length, 4)
  assert.ok(batches[0].results.every(result => result.status === 'completed'))
  assert.match(errors[0], /cumulative child limit/)
  const state = h.root.sessions.latestRun(session.id)!, group = await h.taskGroups!.get(session.id, state.taskId)
  assert.equal(group.snapshot().requests, providerCalls); assert.equal(providerCalls, 20)
  assert.equal(group.snapshot().settledTokens, providerCalls * 102); assert.equal(group.snapshot().tools, 15)
  const first = batches[0].results[0]
  const tool = h.root.tools.get('read_tool_result')!
  const read = await tool.execute({ ref: first.resultRef }, { sessionId: session.id, signal: new AbortController().signal }) as { content: string }
  assert.match(JSON.stringify(read), /The detail exports true/)
  await assert.rejects(Promise.resolve().then(() => tool.execute({ ref: first.resultRef }, { sessionId: first.childSessionId, signal: new AbortController().signal })), /owner|session/i)
  await h.root.sessions.flush(session.id)
  parseLog((await store.read()).map(event => JSON.stringify(event) + '\n').join(''), session.id)
  const inspection = await inspectSession(path.join(logs, session.id, 'events.jsonl'), { tree: true, delegation: {} })
  assert.equal(inspection.integrity.complete, true)
  assert.equal(inspection.coordination?.groups[0].requests, 20)
  assert.equal(inspection.coordination?.groups[0].settledTokens, 20 * 102)
  assert.equal(inspection.coordination?.children.length, 4)
  assert.deepEqual(inspection.delegation, {
    proposed: 2, started: 2, skipped: 0, preBatchErrors: 1, unknownToolOutcomes: 0, batches: 1, childrenCreated: 4,
    childOutcomes: { completed: 4, failed: 0, cancelled: 0, interrupted: 0, invalid_result: 0, skipped: 0, stale: 0 },
    unfinishedCalls: 0, unmatchedEvents: 0, openBatches: 0, unknownChildren: 0,
  })
  for (const result of batches[0].results) {
    const childEvents = (await fs.readFile(path.join(teams, 'sessions', result.childSessionId!, 'events.jsonl'), 'utf8')).trimEnd().split('\n').map(line => JSON.parse(line))
    const childLog = childEvents[0]
    assert.equal(childLog.data.meta.parentSessionId, session.id)
    assert.equal(childLog.data.meta.delegationId, result.delegationId)
  }
})

test('mixed child results preserve valid fenced findings and reject invalid format and mismatched hashes', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'delegate-invalid-')), workspace = path.join(directory, 'project')
  await fs.mkdir(workspace); await fs.writeFile(path.join(workspace, 'entry.ts'), 'entry')
  let rootCalls = 0
  const errors: string[] = []
  const h = await createHarness({ workspace, profile: 'coding', delegation: { mode: 'read-only', directory: path.join(directory, 'teams') }, adapter: { provider: 'scripted', model: 'test', capabilities: { test: { contextWindowTokens: 1_000_000 } }, chat: async request => {
    if (/You are a read-only/.test(request.system ?? '')) {
      const assignment = request.messages?.find(message => message.role === 'user')?.content
      assert.equal(typeof assignment, 'string')
      if (!String(assignment).includes('check hash')) return { usage, content: 'not JSON' }
      const contentSha256 = String(assignment).includes('mismatched') ? contentHash('old entry') : contentHash('entry')
      const payload = JSON.stringify({
        findings: [{ kind: 'observation', text: 'Saw entry.', evidence: [{ path: 'entry.ts', contentSha256 }] }], unresolved: [],
      })
      return { usage, content: fenced(payload, '\r\n') }
    }
    if (rootCalls++ === 0) return { usage, toolCalls: [{ id: 'foreign', name: 'delegate_tasks', arguments: { tasks: [{ ...task(), contextRefs: ['../outside'] }] } }] }
    if (rootCalls === 2) return { usage, toolCalls: [{ id: 'read', name: 'read_file', arguments: { path: 'entry.ts' } }] }
    if (rootCalls === 3) return { usage, toolCalls: [{ id: 'delegate', name: 'delegate_tasks', arguments: {
      tasks: [task(), { ...task(), objective: 'check hash current' }, { ...task(), objective: 'check hash mismatched' }],
    } }] }
    if (rootCalls === 4) return { usage, toolCalls: [{ id: 'recursive', name: 'delegate_tasks', arguments: { tasks: [{ ...task(), role: 'coordinator' }] } }] }
    return { usage, content: 'done' }
  } } })
  t.after(async () => { await h.dispose(); await fs.rm(directory, { recursive: true, force: true }) })
  const session = h.root.sessions.create({ workspace }), agent = h.root.agents.create({ sessionId: session.id, model: 'scripted/test', loop: h.root.agentLoop })
  let batch: DelegationBatch | undefined
  await agent.send('Investigate.', { onToolResult(result) { if (result.name === 'delegate_tasks') { if (result.isError) errors.push(result.renderedContent); else batch = result.value as DelegationBatch } } })
  assert.equal(errors.length, 2)
  assert.deepEqual(batch?.results.map(result => result.status), ['invalid_result', 'completed', 'invalid_result'])
  assert.equal(batch?.results[1]?.findings[0]?.evidence[0]?.contentSha256, contentHash('entry'))
  assert.deepEqual(batch?.results[2]?.findings, [])
  assert.equal(await fs.readFile(path.join(workspace, 'entry.ts'), 'utf8'), 'entry')
  assert.throws(() => parseChildFindings(JSON.stringify({ findings: [{ kind: 'observation', text: 'claim', evidence: [] }], unresolved: [] }), delegationLimits()), /evidence/)
  assert.throws(() => parseChildFindings(JSON.stringify({ findings: [], unresolved: [], delegationId: 'forged', status: 'completed' }), delegationLimits()), /invalid child result/)
  assert.throws(() => delegationLimits({ maxResultBytes: 100_000 }), /persistent protocol bound/)
  assert.throws(() => boundDelegationBatch({ batchId: 'b', results: [{ delegationId: 'a', status: 'failed', findings: [], unresolved: [] }], truncated: false }, { ...delegationLimits(), maxBatchResultBytes: 1 }), /cannot fit/)
})
