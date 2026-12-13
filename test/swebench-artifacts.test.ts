import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { collectEpisodePatchArtifacts, readWorkspacePatchForScoring } from '../scripts/swebench/patch-artifacts.js'

function git(cwd: string, ...args: string[]) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
}

async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'swe-patch-'))
  const workspace = path.join(root, 'workspace')
  await fs.mkdir(workspace)
  git(workspace, 'init', '-q')
  git(workspace, 'config', 'core.autocrlf', 'false')
  await fs.writeFile(path.join(workspace, 'input.txt'), 'broken\n')
  await fs.writeFile(path.join(workspace, 'obsolete.txt'), 'remove\n')
  await fs.writeFile(path.join(workspace, '.gitignore'), 'scratch/\n.mini-dsh/\n')
  git(workspace, 'add', '-A')
  git(workspace, '-c', 'user.name=Fixture', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'base')
  return { root, workspace, base: git(workspace, 'rev-parse', 'HEAD').trim() }
}

const producer = [
  "const fs = require('node:fs')",
  "fs.writeFileSync('input.txt', process.argv[1])",
  "process.stdout.write('ready\\n')",
  "if (process.argv[2] === 'crash') process.exit(23)",
  "if (process.argv[2] === 'wait') setInterval(() => {}, 1000)",
].join('\n')

async function startProducer(workspace: string, content: string, lifetime = 'normal') {
  const child = spawn(process.execPath, ['-e', producer, content, lifetime], { cwd: workspace, stdio: ['ignore', 'pipe', 'ignore'] })
  const closed = once(child, 'close')
  await once(child.stdout, 'data')
  return { child, closed }
}

test('normal native submission and a killed independent producer retain the same canonical snapshot', async (t) => {
  const { root, workspace, base } = await fixture()
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const normalDir = path.join(root, 'native'), killedDir = path.join(root, 'killed')
  const killedTree = path.join(root, 'killed-tree')
  await fs.mkdir(normalDir)
  await fs.mkdir(killedDir)
  git(workspace, 'worktree', 'add', '--quiet', '--detach', killedTree, base)

  const normal = await startProducer(workspace, 'fixed\n')
  assert.deepEqual(await normal.closed, [0, null])
  const submitted = git(workspace, 'diff', '--binary', base)
  const normalArtifacts = await collectEpisodePatchArtifacts({ workspace, episodeDirectory: normalDir,
    patchBase: base, nativePatch: submitted, writersStopped: true })
  assert.equal(normalArtifacts.nativeSubmission.status, 'present')
  assert.equal(normalArtifacts.workspaceSnapshot.status, 'present')

  const killed = await startProducer(killedTree, 'fixed\n', 'wait')
  t.after(() => { killed.child.kill(); return killed.closed })
  const live = await collectEpisodePatchArtifacts({ workspace: killedTree, episodeDirectory: killedDir,
    patchBase: base, writersStopped: false })
  assert.deepEqual(live.workspaceSnapshot, { status: 'unavailable', reason: 'writers-not-stopped' })
  assert.deepEqual(live.nativeSubmission, { status: 'absent' })

  killed.child.kill('SIGTERM')
  const [exitCode, signal] = await killed.closed
  assert.ok(exitCode !== 0 || signal)
  const terminal = await collectEpisodePatchArtifacts({ workspace: killedTree, episodeDirectory: killedDir,
    patchBase: base, writersStopped: true })
  assert.equal(terminal.workspaceSnapshot.status, 'present')
  assert.equal(terminal.workspaceSnapshot.sha256, normalArtifacts.workspaceSnapshot.sha256)
  assert.equal(await fs.readFile(path.join(normalDir, normalArtifacts.nativeSubmission.path), 'utf8'), submitted)
})

test('post-crash snapshots use worktree content and preserve the real index', async (t) => {
  const { root, workspace, base } = await fixture()
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  await fs.writeFile(path.join(workspace, 'input.txt'), 'staged-only value\n')
  git(workspace, 'add', 'input.txt')
  const staged = git(workspace, 'diff', '--cached')
  const crashed = await startProducer(workspace, 'incorrect\n', 'crash')
  assert.deepEqual(await crashed.closed, [23, null])
  await fs.unlink(path.join(workspace, 'obsolete.txt'))
  await fs.writeFile(path.join(workspace, 'new.bin'), Buffer.from([0, 50, 255, 98]))
  await fs.writeFile(path.join(workspace, 'host[temporary].txt'), 'internal evidence\n')
  await fs.mkdir(path.join(workspace, '.mini-dsh'))
  await fs.mkdir(path.join(workspace, 'scratch'))
  await fs.writeFile(path.join(workspace, '.mini-dsh', 'log.jsonl'), 'internal evidence\n')
  await fs.writeFile(path.join(workspace, 'scratch', 'temporary.txt'), 'noise\n')

  const outcome = await collectEpisodePatchArtifacts({ workspace, episodeDirectory: root, patchBase: base,
    writersStopped: true, excludedPaths: ['host[temporary].txt'] })
  assert.equal(outcome.workspaceSnapshot.status, 'present')
  const patchPath = path.join(root, outcome.workspaceSnapshot.path)
  const patch = await readWorkspacePatchForScoring(patchPath, outcome.workspaceSnapshot)
  assert.match(patch, /\+incorrect/)
  assert.match(patch, /deleted file mode/)
  assert.match(patch, /GIT binary patch/)
  assert.doesNotMatch(patch, /staged-only value|internal evidence|scratch/)
  assert.equal(git(workspace, 'diff', '--cached'), staged)
  const scorerTree = path.join(root, 'score')
  git(workspace, 'worktree', 'add', '--quiet', '--detach', scorerTree, base)
  git(scorerTree, 'apply', '--check', patchPath)
  git(scorerTree, 'apply', patchPath)
  assert.notEqual(await fs.readFile(path.join(scorerTree, 'input.txt'), 'utf8'), 'fixed\n')
  await fs.appendFile(patchPath, 'tampered')
  await assert.rejects(readWorkspacePatchForScoring(patchPath, outcome.workspaceSnapshot), /evidence mismatch/)
})

test('a real empty snapshot stays distinct from a worktree lost during cleanup', async (t) => {
  const { root, workspace, base } = await fixture()
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const emptyDir = path.join(root, 'empty'), missingDir = path.join(root, 'missing')
  await fs.mkdir(emptyDir)
  await fs.mkdir(missingDir)
  const empty = await collectEpisodePatchArtifacts({ workspace, episodeDirectory: emptyDir,
    patchBase: base, nativePatch: '', writersStopped: true })
  assert.equal(empty.workspaceSnapshot.status, 'empty')
  assert.equal(empty.nativeSubmission.status, 'empty')
  await fs.rename(workspace, path.join(root, 'released'))
  const missing = await collectEpisodePatchArtifacts({ workspace, episodeDirectory: missingDir,
    patchBase: base, nativePatch: 'recorded native candidate', writersStopped: true })
  assert.deepEqual(missing.workspaceSnapshot, { status: 'unavailable', reason: 'export-failed' })
  assert.equal(missing.nativeSubmission.status, 'present')
  await assert.rejects(fs.stat(path.join(missingDir, 'patch.diff')), { code: 'ENOENT' })
})
