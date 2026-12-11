import fs from 'node:fs/promises'
import path from 'node:path'
import { inspectSession } from '../src/core/session-inspect.js'
import type { DelegationObservation } from '../src/core/delegation-observation.js'
import { trialKey } from './eval-trials.js'
import type { PlannedTrial } from './eval-trials.js'

interface DelegationTrial {
  runId: string
  arm: string
  configured: 'read_only' | 'disabled' | 'unknown'
  evidence: 'complete' | 'missing_evidence' | 'not_applicable'
  issues: string[]
  observed?: DelegationObservation
}
interface ArmDelegation {
  arm: string
  planned: number
  complete: number
  missing: number
  notApplicable: number
  completeWithProposal: number
}

async function observeTrial(protocol: string, trial: PlannedTrial, directories: readonly string[]): Promise<DelegationTrial> {
  const { arm } = trial
  const runId = trialKey(trial)
  const legacy = protocol === 'orchestration-four-arm-v1'
  const orchestrated = legacy && (arm === 'R' || arm === 'R-serial')
  const configured = legacy && arm === 'D' ? 'read_only' : legacy && (arm === 'S' || orchestrated) ? 'disabled' : 'unknown'
  const base = { runId, arm, configured } as const
  if (orchestrated) return { ...base, evidence: 'not_applicable', issues: [] }
  const missing = (issue: string): DelegationTrial => ({ ...base, evidence: 'missing_evidence', issues: [issue] })
  if (directories.length !== 1) return missing(directories.length ? 'ambiguous_run_record' : 'missing_run_record')
  try {
    const parent = path.join(directories[0]!, 'session')
    if (!(await fs.lstat(parent)).isDirectory()) return missing('invalid_parent_session_directory')
    const entries = (await fs.readdir(parent, { withFileTypes: true })).filter(entry => entry.isDirectory())
    if (entries.length !== 1) return missing(entries.length ? 'ambiguous_parent_session' : 'missing_parent_session')
    const sessionId = entries[0]!.name
    const file = path.join(parent, sessionId, 'events.jsonl')
    if (!(await fs.lstat(file)).isFile()) return missing('invalid_parent_log')
    const report = await inspectSession(file, { delegation: { evidenceRunId: runId } })
    if (!report.delegation) return missing('missing_delegation_observation')
    const { matchesEvidenceRun, ...observed } = report.delegation
    if (!matchesEvidenceRun || report.session.id !== sessionId) return missing('unverified_parent_identity')
    const issues = [...new Set<string>(report.integrity.warnings.map(warning => warning.code))]
    if (!report.session.runs || report.session.runs !== report.session.finishedRuns) issues.push('missing_run_terminal')
    if (observed.unfinishedCalls || observed.unmatchedEvents || observed.openBatches || observed.unknownChildren) issues.push('incomplete_delegation_events')
    return { ...base, evidence: issues.length ? 'missing_evidence' : 'complete', issues, observed }
  } catch (error) {
    return missing((error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing_parent_log' : 'unreadable_parent_log')
  }
}

export async function observeBatchDelegation(protocol: string, planned: readonly PlannedTrial[], runDirectories: ReadonlyMap<string, string[]>) {
  const runs = await Promise.all(planned.map(trial => observeTrial(protocol, trial, runDirectories.get(trialKey(trial)) ?? [])))
  const byArm = new Map<string, ArmDelegation>()
  for (const run of runs) {
    let arm = byArm.get(run.arm)
    if (!arm) {
      arm = { arm: run.arm, planned: 0, complete: 0, missing: 0, notApplicable: 0, completeWithProposal: 0 }
      byArm.set(run.arm, arm)
    }
    arm.planned++
    if (run.evidence === 'complete') {
      arm.complete++
      if (run.observed?.proposed) arm.completeWithProposal++
    } else if (run.evidence === 'missing_evidence') arm.missing++
    else arm.notApplicable++
  }
  return { arms: [...byArm.values()], runs }
}

export type BatchDelegationObservation = Awaited<ReturnType<typeof observeBatchDelegation>>

export function formatBatchDelegation(report: BatchDelegationObservation) {
  const lines = ['  Delegation observation (configuration inferred from protocol when known):']
  for (const arm of report.arms) {
    if (arm.notApplicable === arm.planned) {
      lines.push(`    ${arm.arm}: parent delegation not applicable (${arm.planned} planned)`)
    } else {
      const proposalRate = arm.complete ? `${arm.completeWithProposal}/${arm.complete}` : 'n/a'
      lines.push(`    ${arm.arm}: complete ${arm.complete}/${arm.planned}, missing ${arm.missing}, runs with proposals among complete ${proposalRate}`)
    }
  }
  for (const run of report.runs) {
    if (run.evidence === 'not_applicable') continue
    const { observed } = run
    const issues = run.issues.length ? ` (${run.issues.join(', ')})` : ''
    const prefix = `    ${run.runId} configured=${run.configured} evidence=${run.evidence}${issues}`
    if (!observed) { lines.push(prefix); continue }
    const validChildren = observed.childrenCreated && run.evidence === 'complete' ? `${observed.childOutcomes.completed}/${observed.childrenCreated}` : 'n/a'
    const childOutcomes = Object.entries(observed.childOutcomes).filter(([, count]) => count).map(([status, count]) => `${status}=${count}`)
    if (observed.unknownChildren) childOutcomes.push(`unknown=${observed.unknownChildren}`)
    lines.push(`${prefix} ${run.evidence === 'complete' ? 'counts' : 'prefix counts'}: proposed=${observed.proposed} started=${observed.started} batches=${observed.batches} skipped=${observed.skipped} preBatchErrors=${observed.preBatchErrors} unknownToolOutcomes=${observed.unknownToolOutcomes} validChildren=${validChildren}${childOutcomes.length ? ` children(${childOutcomes.join(', ')})` : ''}`)
  }
  return lines
}
