import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { createHarness } from '../src/app/create-harness.js'
import type { HarnessAdapter } from '../src/app/create-harness.js'
import { JsonlStore } from '../src/core/event-store.js'
import { runProspectiveShadow } from '../scripts/swebench/prospective-shadow.js'
import type { ShadowOptions } from '../scripts/swebench/prospective-shadow.js'

function git(cwd: string, ...args: string[]) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
}

const digest = (value: string) => createHash('sha256').update(value).digest('hex')
const budget = { requests: 1, totalTokens: 10, maxTotalTokens: 10_000 }

async function prepare(t: import('node:test').TestContext, maxPatchBytes = 8192) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'dsh-shadow-'))
  t.after(async () => fs.rm(root, { recursive: true, force: true }))
  const workspace = path.join(root, 'work'), evidenceDirectory = path.join(root, 'evidence')
  const policyPath = path.join(root, 'rule.txt'), configurationPath = path.join(root, 'config.json'), taskPath = path.join(root, 'task.txt')
  const grader = path.join(root, 'grader.mjs')
  await fs.mkdir(workspace)
  await fs.writeFile(policyPath, 'synthetic-v1')
  await fs.writeFile(configurationPath, '{"model":"fixture","paid":false}')
  await fs.writeFile(taskPath, 'Repair the shared behavior.')
  await fs.writeFile(grader, [
    "import {readFileSync} from 'node:fs'",
    "process.exit(readFileSync('case.txt','utf8') === 'public-ok\\nshared-boundary-ok\\n' ? 0 : 1)",
  ].join('\n'))
  await fs.writeFile(path.join(workspace, 'case.txt'), 'broken\n')
  git(workspace, 'init', '-q')
  git(workspace, 'config', 'core.autocrlf', 'false')
  git(workspace, 'add', 'case.txt')
  git(workspace, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@invalid.test', 'commit', '-qm', 'base')
  const patchBase = git(workspace, 'rev-parse', 'HEAD')
  const options: Omit<ShadowOptions, 'run'> = {
    workspace, evidenceDirectory, policyPath, configurationPath, taskPath,
    plan: { schemaVersion: 1, taskId: 'synthetic-boundary', policyVersion: 'scripted-fixture-v1', policySha256: digest('synthetic-v1'),
      configurationSha256: digest('{"model":"fixture","paid":false}'), taskSha256: digest('Repair the shared behavior.'),
      patchBase, maxPatchBytes, maxObservations: 3, captureTimeoutMs: 5000 },
    async score(target) {
      try {
        execFileSync(process.execPath, [grader], { cwd: target, stdio: 'ignore', timeout: 2000 })
        return true
      } catch (error) {
        if ((error as { status?: number }).status === 1) return false
        throw error
      }
    },
  }
  return { workspace, evidenceDirectory, options, write: (value: string) => fs.writeFile(path.join(workspace, 'case.txt'), value) }
}

const correct = 'public-ok\nshared-boundary-ok\n'
const falseGreen = 'public-ok\nwrapper-only\n'
const observation = { seq: 2, budget, quiescent: true, action: 'STOP_CANDIDATE', reason: 'synthetic-suggestion' } as const

test('scores first and final Git candidates separately without changing the live index', async t => {
  for (const [first, final, verdictA, verdictB] of [
    [correct, correct, 'pass', 'pass'],
    [correct, falseGreen, 'pass', 'fail'],
    [falseGreen, correct, 'fail', 'pass'],
    [falseGreen, falseGreen, 'fail', 'fail'],
  ] as const) await t.test(verdictA + '/' + verdictB, async t => {
    const fixture = await prepare(t)
    const result = await runProspectiveShadow({ ...fixture.options, async run(observe) {
      await fixture.write(first)
      assert.ok(first.startsWith('public-ok'), 'the old public check accepts both cases')
      await observe(observation)
      await fixture.write(final)
      await observe({ ...observation, seq: 3 })
      await observe({ ...observation, seq: 4 })
      await observe({ ...observation, seq: 5 })
      return { seq: 6, budget: { ...budget, requests: 3 }, quiescent: true }
    } })
    assert.deepEqual([result.firstVerdict, result.finalVerdict], [verdictA, verdictB])
    assert.equal(result.first?.seq, 2)
    assert.equal(result.laterSuggestions, 2)
    assert.equal(result.ignored, 1)
    assert.equal(git(fixture.workspace, 'diff', '--cached', '--name-only'), '')
    assert.equal(git(fixture.workspace, 'status', '--porcelain'), 'M case.txt')
    assert.equal(git(fixture.workspace, 'rev-parse', 'HEAD'), fixture.options.plan.patchBase)
    assert.equal(git(fixture.workspace, 'worktree', 'list', '--porcelain').split('worktree ').length, 2)
    assert.equal((await fs.readdir(path.join(fixture.evidenceDirectory, 'first'))).join(), 'patch.diff')
  })
})

test('rejects modified frozen inputs and evidence inside the live candidate', async t => {
  const fixture = await prepare(t)
  const run = async () => { throw new Error('must reject before running the candidate') }
  await assert.rejects(runProspectiveShadow({ ...fixture.options, run, evidenceDirectory: path.join(fixture.workspace, 'evidence') }), /outside/)
  await fs.writeFile(fixture.options.taskPath, 'Modified task.')
  await assert.rejects(runProspectiveShadow({ ...fixture.options, run }), /digest mismatch/)
  await assert.rejects(fs.stat(fixture.evidenceDirectory), { code: 'ENOENT' })
})

test('keeps cancellation, collection failure, incomplete, empty and no-candidate distinct', async t => {
  for (const kind of ['cancelled', 'fault', 'busy', 'incomplete', 'empty', 'no-candidate'] as const) await t.test(kind, async t => {
    const fixture = await prepare(t, kind === 'incomplete' ? 10 : 8192)
    const result = await runProspectiveShadow({ ...fixture.options, async run(observe) {
      if (kind === 'fault') await fs.writeFile(path.join(fixture.evidenceDirectory, 'first', 'patch.diff'), 'do not overwrite')
      if (kind === 'incomplete') await fixture.write(correct)
      if (kind === 'cancelled') {
        const controller = new AbortController()
        const capture = observe({ ...observation, signal: controller.signal })
        controller.abort()
        await capture
      } else if (kind !== 'no-candidate') await observe({ ...observation, quiescent: kind !== 'busy' })
      await fixture.write(correct)
      return { seq: 3, budget, quiescent: true }
    } })
    assert.equal(result.runnerStatus, 'finished')
    assert.equal(result.firstVerdict, kind === 'empty' || kind === 'incomplete' || kind === 'no-candidate' ? kind : 'unavailable')
    assert.equal(result.finalVerdict, kind === 'incomplete' ? 'incomplete' : 'pass')
    if (kind === 'fault') assert.equal(await fs.readFile(path.join(fixture.evidenceDirectory, 'first', 'patch.diff'), 'utf8'), 'do not overwrite')
  })
})

test('a real harness with a scripted adapter continues after the shadow candidate', async t => {
  const fixture = await prepare(t)
  const result = await runProspectiveShadow({ ...fixture.options, async run(observe) {
    let calls = 0
    let boundary: () => { seq: number; budget: typeof budget }
    const adapter: HarnessAdapter = { provider: 'scripted', model: 'agent', async chat() {
      calls++
      if (calls === 2) await observe({ ...boundary(), quiescent: true, action: 'STOP_CANDIDATE', reason: 'old-check-green' })
      if (calls > 2) return { content: 'done' }
      return { toolCalls: [{ id: 'write-' + calls, name: 'write_file', arguments: { path: 'case.txt', content: calls === 1 ? falseGreen : correct } }] }
    } }
    const harness = await createHarness({ workspace: fixture.workspace, adapter, profile: 'coding', autoApprove: true, projectContext: false })
    try {
      const session = harness.root.sessions.create({})
      const store = await JsonlStore.open(path.join(fixture.evidenceDirectory, 'sessions'), session.id)
      harness.root.sessions.attachStore(session.id, store)
      boundary = () => {
        const state = harness.root.sessions.latestRun(session.id)!
        return { seq: harness.root.sessions.confirmedEvents(session.id).at(-1)!.seq,
          budget: { requests: state.counters.modelRequests, totalTokens: state.counters.totalTokens, maxTotalTokens: 100_000 } }
      }
      const agent = harness.root.agents.create({ sessionId: session.id, model: 'scripted/agent', loop: harness.root.agentLoop,
        budget: { maxTotalTokens: 100_000, maxOutputTokens: 100, minimumOutputTokens: 20 } })
      assert.equal(await agent.send('Repair the shared behavior.'), 'done')
      assert.equal(calls, 3)
      return { ...boundary(), quiescent: true }
    } finally { await harness.root.sessions.close(); await harness.dispose() }
  } })
  assert.deepEqual([result.firstVerdict, result.finalVerdict], ['fail', 'pass'])
  assert.ok(result.first!.seq < result.final!.seq)
  assert.ok(result.first!.budget.requests < result.final!.budget.requests)
})
