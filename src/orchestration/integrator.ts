import { randomUUID } from 'node:crypto'
import {
  cherryPick, cherryPickAbort, commitAll, headCommit, readCommit, resetSoft, stageAll, stagedChangedFiles, treeOf, unmergedFiles,
} from './git.js'
import type { GitRunOptions } from './git.js'
import type { FaultInjector } from './faults.js'
import type { OrchestrationStore } from './store.js'
import type { WorktreeManager } from './worktrees.js'
import type { IntegrationState, OrchestrationState } from './state.js'

export class IntegrationHistoryError extends Error {}

export function verifyAppliedCommit(
  commit: Awaited<ReturnType<typeof readCommit>>,
  parent: string,
  rootId: string,
  attempt: IntegrationAttempt,
) {
  const lines = commit.message.split(/\r?\n/)
  const trailers = { Root: rootId, Attempt: attempt.attemptId, Subtask: attempt.subtaskId }
  const matches = Object.entries(trailers).every(([key, value]) => {
    const prefix = `Mini-DSH-${key}:`
    const matching = lines.filter(line => line.startsWith(prefix))
    return matching.length === 1 && matching[0] === `${prefix} ${value}`
  })
  if (commit.parents.length !== 1 || commit.parents[0] !== parent || !matches ||
    !lines.includes(`(cherry picked from commit ${attempt.commit})`)) {
    throw new Error(`Git commit ${commit.commit} does not match the recorded parent or attempt provenance`)
  }
}

// 旧恢复曾重建 cherry-pick。以已记录的周期终点逆查实际首父链，并逐条核对应用顺序与来源。
export async function resolveFinishedIntegration(
  repository: string, state: OrchestrationState, integration: IntegrationState, options?: GitRunOptions,
) {
  if (integration.status !== 'finished' || !integration.head || !integration.tree) {
    throw new Error(`integration ${integration.integrationId} is not finished`)
  }
  let head = await readCommit(repository, integration.head, options)
  if (head.tree !== integration.tree) throw new Error(`integration ${integration.integrationId} tree does not match its head`)
  const commits = new Map<string, string>()
  for (const applied of [...integration.applied].reverse()) {
    const parent = head.parents[0]
    if (!parent) throw new Error(`integration ${integration.integrationId} has an incomplete commit chain`)
    verifyAppliedCommit(head, parent, state.rootId, {
      attemptId: applied.attemptId, subtaskId: state.attempts[applied.attemptId]!.subtaskId, commit: applied.sourceCommit,
    })
    commits.set(applied.attemptId, head.commit)
    head = await readCommit(repository, parent, options)
  }
  if (head.commit !== integration.baseCommit) throw new Error(`integration ${integration.integrationId} has a different base`)
  return commits
}
export const normalizePath = (value: string) => value.replace(/\\/g, '/').replace(/^\.\//, '')
const comparable = (value: string) => process.platform === 'win32' ? value.toLowerCase() : value
// 写集条目要么是文件（精确匹配），要么是以 / 结尾的目录前缀。目录前缀不包含自身以下的词法捷径：
// 路径已在计划校验里规范化，这里只做覆盖判断。
export function writeSetCovers(file: string, writeSet: readonly string[]) {
  const target = comparable(normalizePath(file))
  return writeSet.some(entry => {
    const normalized = comparable(normalizePath(entry))
    return normalized.endsWith('/') ? target.startsWith(normalized) : target === normalized
  })
}
export function findScopeViolations(changedFiles: readonly string[], writeSet: readonly string[]) {
  return changedFiles.filter(file => !writeSetCovers(file, writeSet))
}
export interface CollectInput {
  worktree: string
  baseCommit: string
  writeSet: readonly string[]
  rootId: string
  attemptId: string
  subtaskId: string
  signal?: AbortSignal
}
export async function collectAndCommit(input: CollectInput) {
  const options: GitRunOptions = input.signal ? { signal: input.signal } : {}
  // Worker 本不该提交；若它仍然提交了，把 attempt 分支软回到基线后由宿主重新提交。
  // 这样整合对象始终是带 trailer 的单一宿主提交，恢复时不依赖 worker 的提交习惯。
  if (await headCommit(input.worktree) !== input.baseCommit) await resetSoft(input.worktree, input.baseCommit)
  await stageAll(input.worktree, options)
  const changedFiles = (await stagedChangedFiles(input.worktree, input.baseCommit, options)).map(normalizePath)
  const scopeViolations = findScopeViolations(changedFiles, input.writeSet)
  if (!changedFiles.length) return { outcome: 'no_changes' as const, changedFiles, scopeViolations }
  if (scopeViolations.length) return { outcome: 'scope_violation' as const, changedFiles, scopeViolations }
  const commit = await commitAll(input.worktree, `mini-dsh: ${input.subtaskId}`, [
    `Mini-DSH-Root: ${input.rootId}`, `Mini-DSH-Attempt: ${input.attemptId}`, `Mini-DSH-Subtask: ${input.subtaskId}`,
  ], options)
  return { outcome: 'succeeded' as const, changedFiles, scopeViolations, commit, tree: await treeOf(input.worktree, commit) }
}
export interface IntegrationAttempt { attemptId: string; subtaskId: string; commit: string }
export interface OpenIntegrationInput {
  store: OrchestrationStore
  manager: WorktreeManager
  baseCommit: string
  wave: number
  signal?: AbortSignal
}
// 跨波次复用同一整合分支：首次从 baseCommit 创建，之后从既有分支的 head 继续。
export async function openIntegration(input: OpenIntegrationInput) {
  const integrationId = `ig_${randomUUID()}`
  const opened = await input.manager.ensureIntegration(input.baseCommit)
  await input.store.append('integration/started', { integrationId, wave: input.wave, baseCommit: opened.baseCommit })
  return { integrationId, path: opened.path, baseCommit: opened.baseCommit }
}
export interface ApplyIntegrationInput {
  store: OrchestrationStore
  integrationId: string
  path: string
  attempt: IntegrationAttempt
  signal?: AbortSignal
  faults?: FaultInjector
}
export async function applyAttempt(input: ApplyIntegrationInput) {
  const options: GitRunOptions = input.signal ? { signal: input.signal } : {}
  const picked = await cherryPick(input.path, input.attempt.commit, options)
  if (!picked.ok) {
    const files = await unmergedFiles(input.path)
    await cherryPickAbort(input.path)
    await input.store.append('integration/conflict', { integrationId: input.integrationId, attemptId: input.attempt.attemptId, files: files.length ? files : ['(unknown)'] })
    return { status: 'conflict' as const, conflict: { attemptId: input.attempt.attemptId, files } }
  }
  // 崩溃点位于 cherry-pick 成功之后、applied 事件落盘之前：整合分支已有提交，日志不知道。
  // 恢复时保留已记账的提交，只重新应用缺少 applied 记录的候选。
  await input.faults?.checkpoint('after-cherry-pick')
  const commit = await headCommit(input.path)
  await input.store.append('integration/applied', {
    integrationId: input.integrationId, attemptId: input.attempt.attemptId, sourceCommit: input.attempt.commit, commit,
  })
  return { status: 'applied' as const, commit }
}
export async function finishIntegration(input: { store: OrchestrationStore; integrationId: string; path: string }) {
  const head = await headCommit(input.path), tree = await treeOf(input.path, head)
  await input.store.append('integration/finished', { integrationId: input.integrationId, head, tree })
  return { head, tree }
}
// 单波次的便捷入口；冲突即停并返回 blocked，由编排器决定人工处置。
export interface IntegrateInput {
  store: OrchestrationStore
  manager: WorktreeManager
  baseCommit: string
  wave: number
  attempts: readonly IntegrationAttempt[]
  alreadyApplied?: readonly string[]
  signal?: AbortSignal
}
export async function integrateAttempts(input: IntegrateInput) {
  const opened = await openIntegration(input)
  const applied: { attemptId: string; sourceCommit: string; commit: string }[] = []
  const skipped = new Set(input.alreadyApplied ?? [])
  for (const attempt of input.attempts) {
    if (skipped.has(attempt.attemptId)) continue
    const result = await applyAttempt({
      store: input.store, integrationId: opened.integrationId, path: opened.path, attempt,
      ...(input.signal ? { signal: input.signal } : {}),
    })
    if (result.status === 'conflict') {
      return { status: 'blocked' as const, integrationId: opened.integrationId, applied, conflict: result.conflict }
    }
    applied.push({ attemptId: attempt.attemptId, sourceCommit: attempt.commit, commit: result.commit })
  }
  const finished = await finishIntegration({ store: input.store, integrationId: opened.integrationId, path: opened.path })
  return { status: 'finished' as const, integrationId: opened.integrationId, ...finished, applied }
}
