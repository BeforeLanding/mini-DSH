import path from 'node:path'
import fs from 'node:fs/promises'
import { runHostShell } from '../core/host-shell.js'
import { utf8Prefix } from '../core/tool-result-store.js'
import { writeArtifact } from './store.js'
import { git, worktreeAddDetached, worktreeRemove } from './git.js'
import type { FaultInjector } from './faults.js'
import type { OrchestrationStore } from './store.js'

const LOG_LIMIT = 16 * 1024
const bounded = (text: string) => Buffer.byteLength(text) <= LOG_LIMIT ? text : utf8Prefix(Buffer.from(text), LOG_LIMIT).toString('utf8')
// 每条命令独占一个从候选提交检出的临时 worktree。
// 命令由宿主执行，不经过 worker 的工具审批，也不复用 worker 的任何自述。
export interface VerifyInput {
  store: OrchestrationStore
  worktree: string
  head: string
  tree: string
  commands: readonly string[]
  signal?: AbortSignal
  timeoutMs?: number
  faults?: FaultInjector
}

export async function candidateVersionIssue(worktree: string, head: string, tree: string, allowGenerated = false, signal?: AbortSignal) {
  const [currentHead, currentTree] = (await git(worktree, ['rev-parse', 'HEAD', 'HEAD^{tree}'], { signal })).trim().split(/\r?\n/)
  if (currentHead !== head || currentTree !== tree) return 'candidate worktree HEAD or tree differs from the integration record'
  const untracked = allowGenerated ? 'no' : 'normal'
  const changes = await git(worktree, ['--no-optional-locks', 'status', '--porcelain=v1', '--ignore-submodules=none', `--untracked-files=${untracked}`], { signal })
  if (changes) return 'candidate worktree contains changes outside the committed tree'
}

async function runIsolatedCheck(input: VerifyInput, command: string, timeoutMs: number, signal: AbortSignal) {
  const checkout = await fs.mkdtemp(path.join(path.dirname(input.worktree), 'v-'))
  let added = false
  let result: Awaited<ReturnType<typeof runHostShell>>
  let versionIssue: string | undefined
  let cleanupIssue: string | undefined
  try {
    await worktreeAddDetached(input.worktree, checkout, input.head, { signal })
    added = true
    const before = await candidateVersionIssue(checkout, input.head, input.tree, false, signal)
    if (before) throw new Error(before)
    result = await runHostShell({ shell: 'sh', command, cwd: checkout, signal, timeoutMs, maxCaptureBytes: 64 * 1024 })
    // The command may have timed out. Use a separate bounded Git read to check the final state.
    versionIssue = await candidateVersionIssue(checkout, input.head, input.tree, true)
      .catch(() => 'candidate worktree version could not be read after verification')
  } finally {
    if (added) await worktreeRemove(input.worktree, checkout).catch(() => { cleanupIssue = 'verification checkout could not be removed' })
    else await fs.rmdir(checkout).catch(() => {})
  }
  return { checkout, versionIssue, cleanupIssue, ...result }
}

export async function verifyIntegration(input: VerifyInput) {
  const commands = [...new Set(input.commands.map(command => command.trim()).filter(Boolean))]
  const results: { command: string; exitCode: number | null; logRef?: string }[] = []
  const initialIssue = await candidateVersionIssue(input.worktree, input.head, input.tree, false, input.signal)
  if (initialIssue) return { passed: false, results, versionIssue: initialIssue }
  let passed = true
  for (const command of commands) {
    const timeoutMs = input.timeoutMs ?? 600_000
    const signal = input.signal ? AbortSignal.any([input.signal, AbortSignal.timeout(timeoutMs)]) : AbortSignal.timeout(timeoutMs)
    const { checkout, executable, result, versionIssue, cleanupIssue } = await runIsolatedCheck(input, command, timeoutMs, signal)
    const processExitCode = result.status === 'exited' ? result.exitCode : null
    const exitCode = versionIssue || cleanupIssue ? null : processExitCode
    const binding = versionIssue ? 'diverged' : 'checked'
    const artifact = await writeArtifact(path.join(input.store.directory, 'artifacts'), {
      head: input.head, tree: input.tree, command, cwd: checkout, executable: executable ?? null, status: result.status,
      exitCode, processExitCode, binding, versionIssue, cleanupIssue, signal: result.signal, durationMs: result.durationMs,
      stdout: bounded(result.stdout.text), stdoutTruncated: result.stdout.truncated,
      stderr: bounded(result.stderr.text), stderrTruncated: result.stderr.truncated,
      ...(result.error ? { error: result.error } : {}),
    })
    // 崩溃点位于命令已运行、证据未落盘：恢复时必须重新运行，旧日志不复用。
    await input.faults?.checkpoint('after-verify-command')
    await input.store.append('verification/finished', { head: input.head, tree: input.tree, command, exitCode, binding, logRef: artifact.ref })
    results.push({ command, exitCode, logRef: artifact.ref })
    if (exitCode !== 0) passed = false
  }
  return { passed, results }
}
