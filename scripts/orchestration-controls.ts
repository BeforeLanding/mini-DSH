import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import type { ChatRequest, ChatResponse } from '../src/core/contracts.js'
import type { PlanInput } from '../src/orchestration/contracts.js'
import { commitAll, git, headCommit, stageAll, statusPorcelain } from '../src/orchestration/git.js'
import { loadOrchestration } from '../src/orchestration/inspect.js'
import { orchestrate } from '../src/orchestration/orchestrator.js'
import { validatePlan } from '../src/orchestration/plan.js'

export const offlineControlsProtocol = 'orchestration-offline-controls-v1'
type ControlEvidence = Record<string, unknown>
interface ControlCase { id: string; run(directory: string): Promise<ControlEvidence> }
type ControlResult = { id: string } & ({ passed: true; evidence: ControlEvidence } | { passed: false; error: string })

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

const cases: readonly ControlCase[] = [
  { id: 'overlapping-write-set', run: overlapControl },
]

// This protocol uses only scripted adapters and disposable case directories.
export async function runOfflineControls() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'mini-dsh-offline-controls-'))
  try {
    const results: ControlResult[] = []
    for (const fixture of cases) {
      try {
        results.push({ id: fixture.id, passed: true, evidence: await fixture.run(path.join(root, fixture.id)) })
      } catch (error) {
        results.push({ id: fixture.id, passed: false, error: error instanceof Error ? error.message : String(error) })
      }
    }
    return { protocol: offlineControlsProtocol, providerRequests: 0, cases: results, passed: results.every(result => result.passed) }
  } finally {
    await fs.rm(root, { recursive: true, force: true })
  }
}
