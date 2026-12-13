import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const maxDiffBytes = 16 * 1024 * 1024
const hostOutput = '.mini-dsh'
const exec = promisify(execFile)

interface SavedPatch {
  status: 'present' | 'empty'
  path: string
  bytes: number
  sha256: string
}

type UnavailablePatch = { status: 'unavailable'; reason: 'writers-not-stopped' | 'export-failed' | 'cancelled' | 'snapshot-timeout' | 'patch-limit' }

export interface EpisodePatchArtifacts {
  schemaVersion: 1
  patchBase: string
  snapshotAt: 'after-runner-stop' | 'paused-observation'
  excludedPaths: string[]
  nativeSubmission: SavedPatch | { status: 'absent' } | UnavailablePatch
  workspaceSnapshot: SavedPatch | UnavailablePatch
}

interface CollectOptions {
  workspace: string
  patchBase: string
  episodeDirectory: string
  nativePatch?: string
  excludedPaths?: readonly string[]
  snapshotAt?: EpisodePatchArtifacts['snapshotAt']
  snapshotTimeoutMs?: number
  maxPatchBytes?: number
  signal?: AbortSignal
  // This is an adapter attestation, not a process probe. The adapter awaits the agent and
  // terminates any worktree-writing children/containers while keeping the worktree available.
  writersStopped: boolean
}

function validatePaths(items: readonly string[]) {
  for (const item of items) {
    if (item.includes('\\') || item.includes('\0') || item.includes(':') ||
      item.split('/').some(segment => !segment || segment === '.' || segment === '..')) {
      throw new Error('patch exclusions must be literal workspace-relative paths')
    }
  }
  return [...new Set(items)].sort()
}

async function savePatch(directory: string, filename: string, patch: Buffer): Promise<SavedPatch> {
  await fs.writeFile(path.join(directory, filename), patch, { flag: 'wx', mode: 0o600 })
  return { status: patch.length ? 'present' : 'empty', path: filename, bytes: patch.length,
    sha256: createHash('sha256').update(patch).digest('hex') }
}

export async function readWorkspacePatchForScoring(filename: string, evidence?: EpisodePatchArtifacts['workspaceSnapshot']) {
  if (evidence?.status === 'unavailable') throw new Error('workspace patch unavailable')
  const bytes = await fs.readFile(filename)
  if (evidence && (bytes.length !== evidence.bytes || createHash('sha256').update(bytes).digest('hex') !== evidence.sha256)) {
    throw new Error('workspace patch evidence mismatch')
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
}

async function exportWorkspacePatch(workspace: string, patchBase: string, excluded: readonly string[], maxBytes: number, signal?: AbortSignal) {
  const indexDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'mini-dsh-swe-index-'))
  try {
    const env = { ...process.env, GIT_INDEX_FILE: path.join(indexDirectory, 'index'), GIT_OPTIONAL_LOCKS: '0', GIT_TERMINAL_PROMPT: '0' }
    const git = async (args: string[], maxBuffer = maxDiffBytes) => (await exec('git', ['-c', 'core.fsmonitor=false', ...args], {
      cwd: workspace, env, encoding: 'buffer', timeout: 60_000, maxBuffer, signal, windowsHide: true,
    })).stdout
    signal?.throwIfAborted()
    const repository = (await git(['rev-parse', '--show-toplevel'])).toString('utf8').trim()
    if (await fs.realpath(repository) !== await fs.realpath(workspace)) throw new Error('workspace is not a repository root')
    await git(['cat-file', '-e', patchBase + '^{commit}'])
    await git(['read-tree', patchBase])
    // Intent-to-add exposes untracked nonignored files to diff without staging their bytes.
    // Exclusions belong on diff, since git add can reject an excluded path that is also ignored.
    await git(['add', '-N', '-A'])
    const patch = await git(['diff', '--binary', '--no-renames', '--no-ext-diff', '--no-textconv', '--no-color',
      '--src-prefix=a/', '--dst-prefix=b/', patchBase, '--', '.', ...excluded.map(item => ':(top,exclude,literal)' + item)], maxBytes)
    // The official prediction format is JSON text. Reject non-UTF-8 text diffs before scoring.
    new TextDecoder('utf-8', { fatal: true }).decode(patch)
    return patch
  } finally { await fs.rm(indexDirectory, { recursive: true, force: true }) }
}

export async function collectEpisodePatchArtifacts(options: CollectOptions): Promise<EpisodePatchArtifacts> {
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i.test(options.patchBase)) throw new Error('patch base must be a full Git commit ID')
  const maxPatchBytes = options.maxPatchBytes ?? maxDiffBytes
  if (!Number.isSafeInteger(maxPatchBytes) || maxPatchBytes < 1 || maxPatchBytes > maxDiffBytes) throw new Error('invalid patch size limit')
  if (options.snapshotTimeoutMs !== undefined &&
    (!Number.isSafeInteger(options.snapshotTimeoutMs) || options.snapshotTimeoutMs < 1 || options.snapshotTimeoutMs > 60_000)) {
    throw new Error('invalid snapshot timeout')
  }
  const excludedPaths = validatePaths([hostOutput, ...(options.excludedPaths ?? [])])
  const destination = path.relative(await fs.realpath(options.workspace).catch(() => path.resolve(options.workspace)),
    await fs.realpath(options.episodeDirectory))
  if (!path.isAbsolute(destination) && destination !== '..' && !destination.startsWith('..' + path.sep)) {
    throw new Error('patch evidence directory must be outside the workspace')
  }
  let nativeSubmission: EpisodePatchArtifacts['nativeSubmission'] = { status: 'absent' }
  if (options.nativePatch !== undefined) {
    try {
      if (Buffer.byteLength(options.nativePatch) > maxDiffBytes) throw new Error('native patch exceeds export limit')
      nativeSubmission = await savePatch(options.episodeDirectory, 'native.patch', Buffer.from(options.nativePatch, 'utf8'))
    } catch {
      nativeSubmission = { status: 'unavailable', reason: 'export-failed' }
    }
  }
  let workspaceSnapshot: EpisodePatchArtifacts['workspaceSnapshot'] = { status: 'unavailable', reason: 'writers-not-stopped' }
  if (options.writersStopped) {
    const timeout = options.snapshotTimeoutMs === undefined ? undefined : AbortSignal.timeout(options.snapshotTimeoutMs)
    const signal = options.signal && timeout ? AbortSignal.any([options.signal, timeout]) : options.signal ?? timeout
    try {
      const patch = await exportWorkspacePatch(options.workspace, options.patchBase, excludedPaths, maxPatchBytes, signal)
      signal?.throwIfAborted()
      workspaceSnapshot = await savePatch(options.episodeDirectory, 'patch.diff', patch)
    } catch (error) {
      const code = (error as NodeJS.ErrnoException | undefined)?.code
      workspaceSnapshot = { status: 'unavailable', reason: options.signal?.aborted ? 'cancelled' : timeout?.aborted ? 'snapshot-timeout' :
        code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER' && options.maxPatchBytes !== undefined ? 'patch-limit' : 'export-failed' }
    }
  }
  return { schemaVersion: 1, patchBase: options.patchBase, snapshotAt: options.snapshotAt ?? 'after-runner-stop',
    excludedPaths, nativeSubmission, workspaceSnapshot }
}
