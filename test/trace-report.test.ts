import test, { type TestContext } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { SessionRuntime } from '../src/core/session-runtime.js'
import { readTraceReport, writeTraceReport } from '../src/app/trace-report.js'

const cli = fileURLToPath(new URL('../src/index.js', import.meta.url))

async function fixture(t: TestContext) {
  const base = await mkdtemp(path.join(os.tmpdir(), 'mini-dsh trace-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const runtime = new SessionRuntime()
  const session = runtime.create({ privatePath: 'never-export-metadata' })
  const file = path.join(base, 'events.jsonl')
  const save = async (suffix = '') => writeFile(file, session.events.map(event => JSON.stringify(event) + '\n').join('') + suffix)
  return { base, runtime, session, file, save }
}

test('trace exposes confirmed and estimated usage, legacy requests, and scoped tool links', async t => {
  const { runtime, session, file, save } = await fixture(t)
  const run = runtime.beginRun(session.id, {}, 'unknown-private-model')
  const { taskId, runId } = run
  const scope = { taskId, runId }
  for (const requestId of ['planned', 'unknown', 'provider-paid', 'estimated-legacy']) {
    runtime.append(session.id, 'model/start', { ...scope, requestId, ...(requestId !== 'estimated-legacy' ? { tracksDispatch: true } : {}) }, run)
    if (requestId === 'unknown' || requestId === 'provider-paid') runtime.append(session.id, 'model/dispatch', { requestId }, run)
  }
  const usage = { inputTokens: 10, outputTokens: 2, totalTokens: 12 }
  runtime.append(session.id, 'model/usage', { ...scope, requestId: 'provider-paid', usage: { ...usage, source: 'provider', uncertain: false, cacheReadTokens: 0 } }, run)
  runtime.append(session.id, 'model/usage', { ...scope, requestId: 'estimated-legacy', usage: { ...usage, source: 'estimated', uncertain: true } }, run)
  runtime.append(session.id, 'tool/start', { ...scope, name: 'bash', toolCallId: 'private-tool-id' }, run)
  runtime.append(session.id, 'tool/result', { toolCallId: 'private-tool-id', name: 'bash', content: 'never-export-tool-output', status: 'unknown' }, run)
  runtime.finishRun(run, 'token_budget')
  await save()
  const report = await readTraceReport(file)
  assert.equal(report.integrity.complete, true)
  assert.equal(report.metrics.requests, 3)
  assert.equal(report.metrics.unknownUsage, 1)
  assert.equal(report.metrics.estimatedTokens, 12)
  assert.equal(report.metrics.providerTokens, 12)
  assert.equal(report.metrics.cacheReadTokens, 0)
  assert.equal(report.metrics.stopReason, 'token_budget')
  assert.equal(report.metrics.model, 'Custom model')
  assert.equal(report.events.find(event => event.type === 'tool/result')?.link, report.events.find(event => event.type === 'tool/start')?.seq)
  assert.ok(report.events.some(event => event.status === 'dispatch unrecorded'))
  assert.doesNotMatch(JSON.stringify(report), /never-export|private-tool-id|unknown-private-model|provider-paid/)
})

test('trace identifies the configured public DeepSeek model from a qualified run selection', async t => {
  const { runtime, session, file, save } = await fixture(t)
  runtime.beginRun(session.id, {}, 'deepseek/deepseek-v4-flash')
  await save()
  assert.equal((await readTraceReport(file)).metrics.model, 'deepseek-v4-flash')
})

test('trace projection keeps accepted legacy enum values scalar for the browser', async t => {
  const { runtime, session, file, save } = await fixture(t)
  const run = runtime.beginRun(session.id, {}, 'offline')
  runtime.finishRun(run, 'completed')
  await save()
  const text = (await readFile(file, 'utf8')).replace('"status":"completed"', '"status":["completed"]')
  await writeFile(file, text)
  const report = await readTraceReport(file)
  assert.equal(report.integrity.complete, true)
  assert.equal(report.metrics.status, 'completed')
  assert.equal(report.events.at(-1)?.status, 'completed')
})

test('trace HTML escapes embedded text, preserves input, and refuses to replace an output', async t => {
  const { base, runtime, session, file, save } = await fixture(t)
  const run = runtime.beginRun(session.id, {}, 'offline')
  runtime.append(session.id, 'user/message', { content: 'secret-text' }, run)
  runtime.append(session.id, 'verification/start', {
    verificationId: 'check', command: '</script><script>window.injected = true</script>', cwd: 'private-location',
    files: [{ path: 'private-name.ts', hash: 'missing' }],
  }, run)
  await save()
  const before = await readFile(file)
  const html = path.join(base, 'trace report.html')
  await writeTraceReport(file, html)
  const projected = await readFile(html, 'utf8')
  assert.match(projected, /Content-Security-Policy/)
  assert.doesNotMatch(projected, /secret-text|private-name|private-location|window\.injected/)
  assert.equal(projected.includes('<!-- TRACE_DATA -->'), false)
  await assert.rejects(writeTraceReport(file, html), { code: 'EEXIST' })
  const privateReport = path.join(base, 'private trace.html')
  await writeTraceReport(file, privateReport, { showDetails: true })
  const privateHtml = await readFile(privateReport, 'utf8')
  assert.ok(privateHtml.includes('\\u003c/script>'))
  assert.doesNotMatch(privateHtml, /<script>window\.injected|secret-text|private-location/)
  assert.deepEqual(await readFile(file), before)
})

test('trace CLI writes the confirmed prefix of a damaged or capped local input', async t => {
  const { base, runtime, session, file, save } = await fixture(t)
  runtime.append(session.id, 'user/message', { content: 'test private prompt' })
  const output = path.join(base, 'prefix.json')
  await save('{"partial":true}')
  const result = spawnSync(process.execPath, [cli, 'trace', file, '--out', output], { cwd: base, encoding: 'utf8', env: { ...process.env, DEEPSEEK_API_KEY: '' } })
  assert.equal(result.status, 2, result.stderr)
  assert.match(result.stderr, /Unterminated/)
  const report = JSON.parse(await readFile(output, 'utf8'))
  assert.equal(report.integrity.complete, false)
  assert.equal(report.events.length, 2)
  await save('{"oversized":"' + 'x'.repeat(16 * 1024 * 1024) + '"}\n')
  assert.match((await readTraceReport(file)).integrity.warning ?? '', /16 MiB/)
})
