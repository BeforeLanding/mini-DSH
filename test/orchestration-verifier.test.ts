import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { git, headCommit, treeOf } from '../src/orchestration/git.js'
import { newRootId, OrchestrationStore } from '../src/orchestration/store.js'
import { verifyIntegration } from '../src/orchestration/verifier.js'

async function fixture(t: import('node:test').TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'verify-'))
  const worktree = path.join(root, 'source')
  await fs.mkdir(worktree)
  const store = await OrchestrationStore.open(path.join(root, 'log'), newRootId())
  t.after(async () => { await store.close(); await fs.rm(root, { recursive: true, force: true }) })
  await git(worktree, ['init', '-q'])
  await fs.writeFile(path.join(worktree, 'source.txt'), 'before\n')
  await git(worktree, ['add', 'source.txt'])
  await git(worktree, ['-c', 'user.name=fixture', '-c', 'user.email=fixture@example.com', 'commit', '-qm', 'candidate'])
  const head = await headCommit(worktree)
  return { store, worktree, head, tree: await treeOf(worktree, head) }
}

test('integration verification rejects a dirty candidate before invoking checks', async t => {
  const input = await fixture(t)
  await fs.writeFile(path.join(input.worktree, 'source.txt'), 'locally altered\n')
  const result = await verifyIntegration({ ...input, commands: ['printf ran > ran.txt'] })
  assert.equal(result.passed, false)
  await assert.rejects(fs.access(path.join(input.worktree, 'ran.txt')), { code: 'ENOENT' })
  assert.equal(await fs.readFile(path.join(input.worktree, 'source.txt'), 'utf8'), 'locally altered\n')
})

test('exit zero cannot certify a modified source or staged change, and the next check sees the original tree', async t => {
  const input = await fixture(t)
  const result = await verifyIntegration({ ...input, commands: [
    'printf altered > source.txt',
    'printf staged > source.txt && git add source.txt',
    'test "$(cat source.txt)" = before && git diff --cached --quiet',
  ] })
  assert.equal(result.passed, false)
  assert.deepEqual(result.results.map(item => item.exitCode), [null, null, 0])
  assert.equal(await fs.readFile(path.join(input.worktree, 'source.txt'), 'utf8'), 'before\n')
})

test('untracked build outputs are allowed within a check and do not leak to later checks', async t => {
  const input = await fixture(t)
  const result = await verifyIntegration({ ...input, commands: [
    'mkdir generated && printf ready > generated/asset && test -f generated/asset',
    'test ! -e generated/asset',
  ] })
  assert.equal(result.passed, true)
  await assert.rejects(fs.access(path.join(input.worktree, 'generated')), { code: 'ENOENT' })
})
