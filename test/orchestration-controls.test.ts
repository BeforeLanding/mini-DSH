import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { offlineControlsProtocol } from '../scripts/orchestration-controls.js'
import type { runOfflineControls } from '../scripts/orchestration-controls.js'

test('the offline controls CLI reports positive and negative engineering controls', () => {
  const cli = fileURLToPath(new URL('../scripts/eval-orchestrate.js', import.meta.url))
  const { stdout, stderr, status, signal, error } = spawnSync(process.execPath, [cli, '--offline-controls'], {
    encoding: 'utf8', timeout: 180_000, windowsHide: true,
  })
  assert.equal(status, 0, [error?.message, signal, stderr, stdout].filter(Boolean).join('\n'))
  const report = JSON.parse(stdout) as Awaited<ReturnType<typeof runOfflineControls>>
  assert.equal(report.protocol, offlineControlsProtocol)
  assert.equal(report.providerRequests, 0)
  assert.equal(report.passed, true, stdout)
  const overlap = report.cases.find(item => item.id === 'overlapping-write-set')
  assert.deepEqual(overlap, { id: 'overlapping-write-set', passed: true, evidence: {
    orderedWaves: [['st-1'], ['st-2']], rejectedBeforeDispatch: true, startedAttempts: 0, scriptedRequests: 0,
  } })
  const conflict = report.cases.find(item => item.id === 'git-conflict-recovery')
  assert.deepEqual(conflict, { id: 'git-conflict-recovery', passed: true, evidence: {
    conflicts: 1, rerunAttempts: 1, rerunWrites: 1, originalIntegrated: false, publicPassed: true, hiddenPassed: true,
  } })
  const survey = report.cases.find(item => item.id === 'read-only-multi-source')
  assert.deepEqual(survey, { id: 'read-only-multi-source', passed: true, evidence: {
    arms: [
      { arm: 'S', hiddenPassed: true, parentReads: 3, proposed: 0, verifiedChildren: 0 },
      { arm: 'D', hiddenPassed: true, parentReads: 1, proposed: 1, verifiedChildren: 2 },
    ],
    incompleteAnswerRejected: true,
  } })
  const minimal = report.cases.find(item => item.id === 'minimal-local-repair')
  assert.deepEqual(minimal, { id: 'minimal-local-repair', passed: true, evidence: {
    initialRejected: true,
    arms: [
      { arm: 'D', delegationAvailable: true, proposed: 0, writes: 1, hiddenPassed: true },
      { arm: 'R', waves: [['st-1']], attempts: 1, hiddenPassed: true },
    ],
  } })
  const misleading = report.cases.find(item => item.id === 'misleading-handoff-summary')
  assert.deepEqual(misleading, { id: 'misleading-handoff-summary', passed: true, evidence: {
    misleadingSummaryDelivered: true,
    outcomes: [
      { implementation: 'reference', verifiedDependencies: 2, publicPassed: true, hiddenPassed: true, hiddenFailedTasks: [] },
      { implementation: 'follow-summary', verifiedDependencies: 2, publicPassed: true, hiddenPassed: false, hiddenFailedTasks: ['st-3'] },
    ],
  } })
  assert.equal(report.cases.length, 5)
})
