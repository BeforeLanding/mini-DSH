import { createHash } from 'node:crypto'
import { open, readFile, stat, writeFile } from 'node:fs/promises'
import { extname } from 'node:path'
import type { SessionEvent } from '../core/contracts.js'
import { createLogRecordParser, isRecord } from '../core/event-store.js'

const maxBytes = 16 * 1024 * 1024
const maxRecords = 10_000
const builtin = new Set(['bash', 'read_file', 'write_file', 'edit_file', 'glob', 'grep', 'read_history', 'read_tool_result', 'request_trace', 'task_report', 'task_changes', 'delegate_tasks'])
const publicModels = new Set(['deepseek-chat', 'deepseek-reasoner', 'deepseek-v4-flash', 'deepseek-v4-pro'])
type Fields = Record<string, string | number | boolean | null>
export interface TraceEvent {
  seq: number; at?: string; type: string; label?: string; detail?: string; runId?: string; taskId?: string; status?: string; tool?: string; link?: number; fields?: Fields
}
export interface TraceReport {
  version: 1; title: string; source: string; sessionId: string
  integrity: { complete: boolean; warning?: string }
  events: TraceEvent[]
  metrics: { model?: string; status?: string; requests?: number; tools?: number; providerTokens?: number; estimatedTokens?: number; unknownUsage?: number; inputTokens?: number; outputTokens?: number; cacheReadTokens?: number; compactions?: number; retries?: number; elapsedMs?: number; stopReason?: string }
}
interface TraceOptions { title?: string; source?: 'scripted' | 'local'; showDetails?: boolean }

function aliases(prefix: string) {
  const ids = new Map<string, string>()
  return (id: string) => {
    let alias = ids.get(id)
    if (alias === undefined) {
      alias = prefix + '-' + (ids.size + 1)
      ids.set(id, alias)
    }
    return alias
  }
}
function preview(value: string) { return value.length > 512 ? value.slice(0, 512) + '…' : value }
function toolName(raw: string) { return builtin.has(raw) ? raw : 'external tool' }
function modelName(raw: string, source: TraceOptions['source']) {
  if (source === 'scripted') return 'Scripted model'
  const name = raw.startsWith('deepseek/') ? raw.slice('deepseek/'.length) : raw
  return publicModels.has(name) ? name : 'Custom model'
}

function project(options: TraceOptions) {
  const report: TraceReport = {
    version: 1, title: options.title ?? 'Agent session trace', source: options.source ?? 'local', sessionId: 'session-1',
    integrity: { complete: true }, events: [], metrics: {},
  }
  const run = aliases('run'), task = aliases('task'), modelRequest = aliases('request'), fileAlias = aliases('file'), version = aliases('version')
  const toolIds = new Map<string, TraceEvent>(), toolArgs = new Map<string, Fields>(), runIds = new Map<string, TraceEvent>()
  const fileEdits = new Map<string, { row: TraceEvent; path: string }>()
  type CheckStart = Extract<SessionEvent, { type: 'verification/start' }>['data']
  const checks = new Map<string, { event: TraceEvent; files: CheckStart['files']; result?: TraceEvent }>()
  const editsByPath = new Map<string, number>()
  const requests = new Map<string, { marker: 'legacy' | 'prepared' | 'recorded'; rejected?: boolean; used?: boolean; event: TraceEvent }>()
  const retryRequests = new Set<string>()
  const fileName = (id: string) => options.showDetails ? preview(id) : fileAlias(id)
  let activeMs = 0, provider = 0, input = 0, output = 0, cached = 0, estimated = 0
  let providerRecords = 0, cacheRecords = 0, estimatedRecords = 0, finishes = 0, tools = 0, compactions = 0, retries = 0
  function accept(event: SessionEvent) {
    const row: TraceEvent = { seq: event.seq, type: event.type }
    if (/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(event.at) && Number.isFinite(Date.parse(event.at))) row.at = event.at
    if (event.taskId) row.taskId = task(event.taskId)
    if (event.runId) row.runId = run(event.runId)
    switch (event.type) {
      case 'model/fragment': case 'assistant/message': case 'context/snapshot': return
      case 'assistant/tool_calls':
        for (const call of event.data.toolCalls) {
          const fields: Fields = {}
          const args = call.arguments
          if (['read_file', 'edit_file', 'write_file'].includes(call.name) && typeof args?.path === 'string') fields.file = fileName(args.path)
          if (options.showDetails && call.name === 'bash' && typeof args?.command === 'string') fields.command = preview(args.command)
          toolArgs.set(JSON.stringify([event.runId, call.id]), fields)
        }
        return
      case 'user/message': row.label = 'User message recorded'; break
      case 'session/config': report.metrics.model = modelName(event.data.model, options.source); break
      case 'run/start': case 'run/finish': {
        const state = event.data.state
        // The historical parser validates enums by string value. Keep the projected schema scalar.
        const status = String(state.status)
        row.taskId = task(state.taskId)
        row.runId = run(state.runId)
        row.status = state.previousRunId && event.type === 'run/start' ? 'resumed' : status
        row.fields = {}
        for (const key of ['maxModelRequests', 'maxToolCalls', 'maxActiveDurationMs', 'maxTotalTokens', 'contextWindowTokens', 'inputTargetTokens', 'requestTimeoutMs'] as const) {
          const limit = state.policy[key]
          if (limit !== undefined) row.fields[key] = limit
        }
        if (event.type === 'run/start') {
          const prior = state.previousRunId ? runIds.get(state.previousRunId) : undefined
          if (prior) row.link = prior.seq
          runIds.set(state.runId, row)
          report.metrics.status = state.previousRunId ? 'resumed · end unrecorded' : 'end unrecorded'
          delete report.metrics.stopReason
        } else {
          activeMs += state.counters.activeDurationMs
          finishes++
          row.fields.activeDurationMs = state.counters.activeDurationMs
          report.metrics.status = status
          report.metrics.stopReason = status
          const prior = runIds.get(state.runId)
          if (prior) row.link = prior.seq
        }
        if (event.type === 'run/start' || report.metrics.model === undefined) report.metrics.model = modelName(state.model, options.source)
        break
      }
      case 'run/error':
        row.status = 'error'
        row.fields = { stage: String(event.data.stage), kind: String(event.data.errorKind) }
        if (event.data.httpStatus !== undefined) row.fields.httpStatus = event.data.httpStatus
        break
      case 'model/start':
        row.status = event.data.tracksDispatch ? 'prepared' : 'legacy'
        row.fields = { request: modelRequest(event.data.requestId) }
        if (event.data.purpose) row.fields.purpose = event.data.purpose
        if (event.data.estimatedInputTokens !== undefined) row.fields.estimatedInputTokens = event.data.estimatedInputTokens
        requests.set(event.data.requestId, { marker: event.data.tracksDispatch ? 'prepared' : 'legacy', event: row })
        break
      case 'model/dispatch': case 'model/rejected': case 'model/end': case 'model/usage': {
        const request = requests.get(event.data.requestId)
        if (request) row.link = request.event.seq
        row.fields = { request: modelRequest(event.data.requestId) }
        if (event.type === 'model/dispatch') {
          row.status = 'dispatch boundary'
          if (request) request.marker = 'recorded'
        } else if (event.type === 'model/rejected') {
          row.status = 'rejected'
          row.fields.reason = String(event.data.reason)
          if (request) request.rejected = true
        } else if (event.type === 'model/end') {
          row.status = event.data.complete ? 'completed' : 'incomplete'
        } else {
          const usage = event.data.usage
          const source = String(usage.source)
          row.status = source
          row.fields.inputTokens = usage.inputTokens
          row.fields.outputTokens = usage.outputTokens
          row.fields.totalTokens = usage.totalTokens
          row.fields.source = source
          row.fields.uncertain = usage.uncertain
          row.fields.retry = retryRequests.has(event.data.requestId)
          const cache = usage.cacheReadTokens
          const hasCache = typeof cache === 'number' && Number.isSafeInteger(cache) && cache >= 0 && cache <= usage.inputTokens
          if (hasCache) row.fields.cacheReadTokens = cache
          if (request) request.used = true
          if (source === 'provider') {
            providerRecords++
            provider += usage.totalTokens; input += usage.inputTokens; output += usage.outputTokens
            if (hasCache) { cacheRecords++; cached += cache }
          } else { estimatedRecords++; estimated += usage.totalTokens }
        }
        break
      }
      case 'model/retry':
        retries++
        retryRequests.add(event.data.nextRequestId)
        row.status = 'retry'
        row.fields = { attempt: event.data.attempt, delayMs: event.data.delayMs, kind: String(event.data.errorKind), request: modelRequest(event.data.nextRequestId) }
        break
      case 'context/projection':
        row.fields = { estimatedInputTokens: event.data.estimatedInputTokens, reservedOutputTokens: event.data.reservedOutputTokens, safetyMarginTokens: event.data.safetyMarginTokens, prunedTasks: event.data.removedTaskIds.length }
        if (event.data.requestId) row.fields.request = modelRequest(event.data.requestId)
        break
      case 'context/summary-start': case 'context/summary':
        row.fields = { projectedTokens: event.data.projectedTokens, budgetTokens: event.data.budgetTokens, trigger: String(event.data.trigger) }
        if (event.type === 'context/summary') {
          compactions++
          row.link = event.data.startSeq
          row.fields.shadowedTokens = event.data.shadowedTokens
          row.fields.summaryTokens = event.data.summaryTokens
        }
        break
      case 'context/summary-end':
        row.status = event.data.outcome.kind
        row.link = event.data.startSeq
        if (event.data.outcome.kind === 'declined') row.fields = { reason: String(event.data.outcome.reason) }
        break
      case 'tool/start': {
        tools++
        row.tool = toolName(event.data.name)
        const key = JSON.stringify([event.runId, event.data.toolCallId])
        const args = toolArgs.get(key)
        if (args && Object.keys(args).length) row.fields = args
        toolIds.set(key, row)
        break
      }
      case 'tool/result': {
        const start = toolIds.get(JSON.stringify([event.runId, event.data.toolCallId]))
        if (start) row.link = start.seq
        row.tool = start?.tool ?? (event.data.name ? toolName(event.data.name) : undefined)
        const status = String(event.data.status)
        row.status = status === 'skipped' || status === 'unknown' ? status : event.data.isError ? 'error' : 'completed'
        if (event.data.previewTruncated) row.fields = { previewTruncated: true }
        break
      }
      case 'file/baseline': case 'file/observed': case 'file/change':
        row.fields = { file: fileName(event.data.path) }
        if (event.type === 'file/observed') row.fields.version = version(event.data.hash)
        if (event.type === 'file/change') {
          fileEdits.set(event.data.changeId, { row, path: event.data.path })
          if (event.data.before?.hash) row.fields.before = version(event.data.before.hash)
          if (event.data.after?.hash) row.fields.after = version(event.data.after.hash)
        }
        break
      case 'file/change-result': {
        row.status = String(event.data.status)
        const change = fileEdits.get(event.data.changeId)
        if (change) {
          row.link = change.row.seq
          row.fields = { ...change.row.fields }
          if (row.status === 'applied') editsByPath.set(change.path, row.seq)
        }
        break
      }
      case 'verification/start':
        row.fields = { files: event.data.files.length, versions: preview(event.data.files.map(item => fileName(item.path) + ' @ ' + (item.hash ? version(item.hash) : 'unknown')).join(', ')) }
        if (options.showDetails) row.detail = preview(event.data.command)
        row.status = 'unknown'
        checks.set(event.data.verificationId, { event: row, files: event.data.files })
        break
      case 'verification/result': {
        const { commandResult, files } = event.data
        const commandStatus = String(commandResult.status)
        const start = checks.get(event.data.verificationId)
        if (start) {
          row.link = start.event.seq
          start.result = row
          start.event.status = 'recorded'
        }
        const versionMatch = start && files.length > 0 && start.files.length === files.length && files.every((file, i) => {
          const before = start.files[i]
          return before?.path === file.path && !file.error && !before.error && before.hash === file.hash && before.location === file.location
        })
        row.status = commandStatus === 'exited' && commandResult.exitCode !== 0 ? 'failed'
          : commandStatus !== 'exited' || !start || files.some(file => file.error) ? 'unknown'
          : versionMatch ? 'passed' : 'stale'
        row.fields = { files: files.length, exitCode: commandResult.exitCode, durationMs: commandResult.durationMs, commandStatus }
        break
      }
      case 'group/budget-reserved': row.fields = { reservedTokens: event.data.reserve }; break
      case 'group/usage-unknown': row.status = 'unknown'; break
      case 'group/budget-settled': row.fields = { totalTokens: event.data.usage.totalTokens, source: event.data.usage.source, overrun: event.data.overrun }; break
      case 'delegation/child-created': row.fields = { role: String(event.data.role) }; break
      case 'delegation/child-finish': row.status = String(event.data.status); break
    }
    report.events.push(row)
  }
  function finish() {
    let dispatched = 0, unknown = 0
    for (const request of requests.values()) {
      if (request.rejected) { request.event.status = 'rejected'; continue }
      if (request.marker === 'prepared' && !request.used) {
        request.event.status = 'dispatch unrecorded'
        continue
      }
      dispatched++
      if (request.marker === 'legacy') request.event.status = 'legacy boundary'
      else request.event.status = 'dispatch recorded'
      if (!request.used) unknown++
    }
    for (const check of checks.values()) {
      if (check.result?.status !== 'passed' || !check.result.fields) continue
      const resultSeq = check.result.seq
      check.result.fields.evidence = check.files.some(file => (editsByPath.get(file.path) ?? 0) > resultSeq) ? 'stale after a logged edit' : 'matches during recorded check'
    }
    if (report.events.length > 0) Object.assign(report.metrics, { requests: dispatched, unknownUsage: unknown, tools, compactions, retries })
    if (finishes > 0) report.metrics.elapsedMs = activeMs
    if (providerRecords > 0) Object.assign(report.metrics, { providerTokens: provider, inputTokens: input, outputTokens: output })
    if (cacheRecords > 0) report.metrics.cacheReadTokens = cached
    if (estimatedRecords > 0) report.metrics.estimatedTokens = estimated
    return report
  }
  return { report, accept, finish }
}

export async function readTraceReport(inputPath: string, options: TraceOptions = {}): Promise<TraceReport> {
  const { report, accept, finish } = project(options)
  const before = await stat(inputPath)
  if (!before.isFile()) throw new Error('trace input must be a regular JSONL file')
  const file = await open(inputPath, 'r')
  let parser: ReturnType<typeof createLogRecordParser> | undefined
  let lineNumber = 0
  const warn = (warning: string) => { report.integrity = { complete: false, warning } }
  try {
    const opened = await file.stat()
    if (!opened.isFile()) throw new Error('trace input must be a regular JSONL file')
    const limit = Math.min(opened.size, maxBytes)
    const contents = Buffer.alloc(limit)
    let read = 0
    while (read < limit) {
      const { bytesRead } = await file.read(contents, read, limit - read)
      if (bytesRead === 0) break
      read += bytesRead
    }
    const decode = new TextDecoder('utf-8', { fatal: true })
    const bytes = contents.subarray(0, read)
    let start = 0
    while (start < bytes.length && lineNumber < maxRecords) {
      const end = bytes.indexOf(10, start)
      if (end < 0) break
      lineNumber++
      try {
        const line = decode.decode(bytes.subarray(start, end))
        if (!parser) {
          const first: unknown = JSON.parse(line)
          if (!isRecord(first) || typeof first.sessionId !== 'string' || first.type !== 'session/start') throw new Error('missing session start')
          parser = createLogRecordParser(first.sessionId)
        }
        accept(parser(line))
        start = end + 1
      } catch {
        warn('Invalid or unsupported event at line ' + lineNumber + '. Showing the confirmed prefix.')
        break
      }
    }
    if (report.integrity.complete && opened.size > maxBytes) warn('16 MiB input limit reached. Showing the confirmed prefix.')
    else if (report.integrity.complete && start < bytes.length) warn(lineNumber === maxRecords ? '10,000-record limit reached. Showing the confirmed prefix.' : 'Unterminated final record. Showing the confirmed prefix.')
    else if (report.integrity.complete && lineNumber === 0) warn('No session events recorded.')
    const after = await stat(inputPath).catch(() => undefined)
    if (report.integrity.complete && (!after || opened.ino !== after.ino || opened.size !== after.size || opened.mtimeMs !== after.mtimeMs || read !== limit)) warn('Input changed during export. Showing the confirmed prefix.')
  } finally { await file.close() }
  return finish()
}

async function renderHtml(report: TraceReport) {
  const asset = (filename: string) => readFile(new URL('./trace-viewer/' + filename, import.meta.url), 'utf8')
  const [html, css, rawScript] = await Promise.all([asset('viewer.html'), asset('viewer.css'), asset('viewer.js')])
  const script = rawScript.replace(/\r\n?/g, '\n')
  const hash = createHash('sha256').update(script).digest('base64')
  const policy = "default-src 'none'; script-src 'sha256-" + hash + "'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
  const data = JSON.stringify(report).replace(/</g, '\\u003c')
  const substitutions: Record<string, string> = {
    TRACE_STYLE: '<meta http-equiv="Content-Security-Policy" content="' + policy + '"><style>' + css + '</style>',
    TRACE_DATA: '<script type="application/json" id="trace-data">' + data + '</script>',
    TRACE_SCRIPT: '<script type="module">' + script + '</script>',
  }
  return html.replace(/<!-- (TRACE_STYLE|TRACE_DATA|TRACE_SCRIPT) -->/g, (_, key: string) => substitutions[key]!)
}

export async function writeTraceReport(inputPath: string, outputPath: string, options: TraceOptions = {}): Promise<TraceReport> {
  const extension = extname(outputPath).toLowerCase()
  if (extension !== '.html' && extension !== '.json') throw new Error('trace output must have an .html or .json extension')
  const report = await readTraceReport(inputPath, options)
  await writeFile(outputPath, extension === '.html' ? await renderHtml(report) : JSON.stringify(report) + '\n', { flag: 'wx', mode: 0o600 })
  return report
}
