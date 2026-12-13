import { createHash } from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { performance } from 'node:perf_hooks'
import { git, worktreeAddDetached, worktreeRemove } from '../../src/orchestration/git.js'
import { collectEpisodePatchArtifacts, readWorkspacePatchForScoring } from './patch-artifacts.js'
import type { EpisodePatchArtifacts } from './patch-artifacts.js'

const digest = (bytes: Uint8Array | string) => createHash('sha256').update(bytes).digest('hex')
const id = /^[a-zA-Z0-9_.-]{1,100}$/
const sha = /^[a-f0-9]{64}$/

export interface ShadowPlan {
  schemaVersion: 1
  taskId: string
  policyVersion: string
  policySha256: string
  configurationSha256: string
  taskSha256: string
  patchBase: string
  maxPatchBytes: number
  maxObservations: number
  captureTimeoutMs: number
}

export interface ShadowBoundary {
  seq: number
  budget: { requests: number; totalTokens: number; maxTotalTokens: number | null }
  // The experiment driver awaits observation while the runner and other writers stay paused.
  quiescent: boolean
  signal?: AbortSignal
}

export interface ShadowObservation extends ShadowBoundary {
  action: 'CONTINUE' | 'VERIFY' | 'REVIEW' | 'STOP_CANDIDATE' | 'ABSTAIN'
  reason: string
  decisionMs?: number
}

type Snapshot = EpisodePatchArtifacts['workspaceSnapshot']
type Captured = { seq: number; budget: ShadowBoundary['budget']; startedAt: string; durationMs: number; snapshot: Snapshot }
type Verdict = 'pass' | 'fail' | 'unavailable' | 'empty' | 'incomplete' | 'no-candidate'

export interface ShadowOptions {
  workspace: string
  evidenceDirectory: string
  plan: Readonly<ShadowPlan>
  policyPath: string
  configurationPath: string
  taskPath: string
  run(observe: (observation: ShadowObservation) => Promise<void>): Promise<ShadowBoundary>
  // Called only after run returned, with a private fresh checkout that holds one candidate.
  score(workspace: string): Promise<boolean>
}

export async function runProspectiveShadow(input: ShadowOptions) {
  const started = performance.now()
  const { plan, run, score } = input
  if (plan.schemaVersion !== 1 || !id.test(plan.taskId) || !id.test(plan.policyVersion) || !sha.test(plan.policySha256) ||
    !sha.test(plan.configurationSha256) || !sha.test(plan.taskSha256) || !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(plan.patchBase) ||
    !Number.isSafeInteger(plan.maxPatchBytes) || plan.maxPatchBytes < 1 || plan.maxPatchBytes > 16 * 1024 * 1024 ||
    !Number.isSafeInteger(plan.captureTimeoutMs) || plan.captureTimeoutMs < 1 || plan.captureTimeoutMs > 60_000 ||
    !Number.isSafeInteger(plan.maxObservations) || plan.maxObservations < 1 || plan.maxObservations > 10_000) {
    throw new Error('invalid shadow plan')
  }
  const matches = await Promise.all([[input.policyPath, plan.policySha256], [input.configurationPath, plan.configurationSha256], [input.taskPath, plan.taskSha256]]
    .map(async ([file, expected]) => digest(await fs.readFile(file)) === expected))
  if (matches.includes(false)) throw new Error('shadow plan digest mismatch')
  const workspace = await fs.realpath(input.workspace)
  const requested = path.resolve(input.evidenceDirectory)
  const evidence = path.join(await fs.realpath(path.dirname(requested)), path.basename(requested))
  const relative = path.relative(workspace, evidence)
  if (!relative || (!path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep))) {
    throw new Error('shadow evidence must be stored outside the candidate repository')
  }
  // Copy only allowlisted fields. Task text, response data and hidden scorer inputs are absent.
  const frozen = Object.freeze({
    schemaVersion: plan.schemaVersion, taskId: plan.taskId, policyVersion: plan.policyVersion, policySha256: plan.policySha256,
    configurationSha256: plan.configurationSha256, taskSha256: plan.taskSha256, patchBase: plan.patchBase, maxPatchBytes: plan.maxPatchBytes,
    maxObservations: plan.maxObservations, captureTimeoutMs: plan.captureTimeoutMs,
  })
  const bytes = JSON.stringify(frozen) + '\n'
  await fs.mkdir(evidence)
  await fs.writeFile(path.join(evidence, 'plan.json'), bytes, { flag: 'wx', mode: 0o600 })
  await fs.mkdir(path.join(evidence, 'first'))
  await fs.mkdir(path.join(evidence, 'final'))
  const preparationMs = performance.now() - started

  async function capture(name: 'first' | 'final', point: ShadowBoundary): Promise<Captured> {
    const captureStarted = performance.now()
    const startedAt = new Date().toISOString()
    const { requests, totalTokens, maxTotalTokens } = point.budget
    let snapshot: Snapshot = { status: 'unavailable', reason: 'export-failed' }
    try {
      snapshot = (await collectEpisodePatchArtifacts({
        workspace, patchBase: frozen.patchBase, episodeDirectory: path.join(evidence, name),
        writersStopped: point.quiescent, snapshotAt: name === 'first' ? 'paused-observation' : 'after-runner-stop',
        snapshotTimeoutMs: frozen.captureTimeoutMs, maxPatchBytes: frozen.maxPatchBytes, signal: point.signal,
      })).workspaceSnapshot
    } catch { /* Capture failure cannot interrupt the observed runner. */ }
    return { snapshot, seq: point.seq, budget: { requests, totalTokens, maxTotalTokens }, startedAt, durationMs: performance.now() - captureStarted }
  }

  let previousSeq = 0, observations = 0, ignored = 0, laterSuggestions = 0, observationMs = 0
  let measuredDecisionMs = 0, measuredDecisions = 0, scoringCleanupFailures = 0
  let first: (Captured & { reason: string }) | undefined
  let firstCapture: Promise<void> | undefined
  let runnerStatus: 'finished' | 'error' = 'finished'
  let final: Captured | undefined
  const valid = (point: ShadowBoundary) => Number.isSafeInteger(point.seq) && point.seq > 0 &&
    [point.budget.requests, point.budget.totalTokens, point.budget.maxTotalTokens ?? 0].every(value => Number.isSafeInteger(value) && value >= 0)
  try {
    const finalBoundary = await run(async point => {
      const observedAt = performance.now()
      try {
        if (!valid(point) || !id.test(point.reason) || point.seq <= previousSeq || observations >= frozen.maxObservations) { ignored++; return }
        previousSeq = point.seq
        observations++
        if (point.decisionMs !== undefined && Number.isFinite(point.decisionMs) && point.decisionMs >= 0) {
          measuredDecisionMs += point.decisionMs
          measuredDecisions++
        }
        if (point.action !== 'STOP_CANDIDATE') return
        if (firstCapture) { laterSuggestions++; return }
        firstCapture = capture('first', point).then(async captured => {
          first = { ...captured, reason: point.reason }
          try {
            await fs.writeFile(path.join(evidence, 'first.json'), JSON.stringify(first) + '\n', { flag: 'wx', mode: 0o600 })
          } catch { /* The run can continue; retained snapshot remains individually verifiable. */ }
        })
        await firstCapture
      } finally { observationMs += performance.now() - observedAt }
    })
    await firstCapture
    if (valid(finalBoundary) && finalBoundary.seq >= previousSeq) final = await capture('final', finalBoundary)
  } catch { runnerStatus = 'error'; await firstCapture }

  async function independentlyScore(name: 'first' | 'final', captured?: Captured): Promise<Verdict> {
    if (!captured) return name === 'first' ? 'no-candidate' : 'unavailable'
    const snapshot = captured.snapshot
    if (snapshot.status === 'unavailable') return ['snapshot-timeout', 'patch-limit'].includes(snapshot.reason) ? 'incomplete' : 'unavailable'
    const file = path.join(evidence, name, snapshot.path)
    const target = path.join(evidence, name, 'scoring-worktree')
    let created = false
    try {
      await readWorkspacePatchForScoring(file, snapshot)
      if (snapshot.status === 'empty') return 'empty'
      await worktreeAddDetached(workspace, target, frozen.patchBase)
      created = true
      await git(target, ['apply', '--whitespace=nowarn', '--', file])
      const passed = await score(target)
      return passed === true ? 'pass' : passed === false ? 'fail' : 'incomplete'
    } catch { return 'incomplete' }
    finally { if (created) await worktreeRemove(workspace, target).catch(() => { scoringCleanupFailures++ }) }
  }

  const scoringStarted = performance.now()
  const firstVerdict = await independentlyScore('first', first), finalVerdict = await independentlyScore('final', final)
  const report = {
    planSha256: digest(bytes), runnerStatus, observations, ignored, laterSuggestions,
    preparationMs, observationMs, measuredDecisionMs, measuredDecisions, scoringMs: performance.now() - scoringStarted,
    scoringCleanupFailures, first, final, firstVerdict, finalVerdict,
  }
  await fs.writeFile(path.join(evidence, 'report.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx', mode: 0o600 })
  return report
}
