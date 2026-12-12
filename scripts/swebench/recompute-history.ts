import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { pairedFourCell, wilsonInterval } from './protocol.js'

const arms = ['baseline', 'minimal', 'full'] as const
type Arm = typeof arms[number]
const statuses = ['completed', 'budget', 'timeout', 'failed', 'infrastructure', 'cancelled']
const artifacts = ['workspace-export', 'native-prediction', 'missing-native-prediction']
const countFields = ['requests', 'inputTokens', 'outputTokens', 'cacheReadTokens', 'trackedPathsAfterStop', 'untrackedPathsAfterStop'] as const

type Episode = {
  id: string
  arm: Arm
  status: string
  officialResolved: boolean
  officialEmptyPatch: boolean
  officialArtifact: string
  usageUnknown: boolean
  costUsdEstimate: number | null
  postStopMatchesOfficialArm: Arm[] | null
} & Record<typeof countFields[number], number | null>

const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const isArm = (value: unknown): value is Arm => typeof value === 'string' && arms.some(arm => arm === value)
const count = (value: unknown) => value === null || (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0)
const isStatus = (value: unknown, values: readonly string[]) => typeof value === 'string' && values.includes(value)
const digest = (value: unknown) => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value)
const label = (value: unknown) => typeof value === 'string' && /^[a-zA-Z0-9./@_-]+$/.test(value)

function validateEpisode(value: unknown): Episode {
  if (!record(value) || typeof value.id !== 'string' || !/^[A-Za-z0-9_.-]+__[A-Za-z0-9_.-]+-\d+$/.test(value.id) ||
    !isArm(value.arm) || !isStatus(value.status, statuses) || !isStatus(value.officialArtifact, artifacts) ||
    typeof value.officialResolved !== 'boolean' || typeof value.officialEmptyPatch !== 'boolean' ||
    value.officialResolved && value.officialEmptyPatch || typeof value.usageUnknown !== 'boolean' ||
    !countFields.every(key => count(value[key])) ||
    !(value.costUsdEstimate === null || (typeof value.costUsdEstimate === 'number' && Number.isFinite(value.costUsdEstimate) && value.costUsdEstimate >= 0)) ||
    !(value.postStopMatchesOfficialArm === null || (Array.isArray(value.postStopMatchesOfficialArm) && value.postStopMatchesOfficialArm.every(isArm))) ||
    typeof value.cacheReadTokens === 'number' && typeof value.inputTokens === 'number' && value.cacheReadTokens > value.inputTokens ||
    value.canonicalSnapshotOutcome !== null || value.rescoredOutcome !== null) {
    throw new Error('invalid or nonhistorical SWE-bench episode')
  }
  return value as Episode
}

function totals(rows: readonly Episode[], value: (row: Episode) => number | null) {
  const observed = rows.flatMap(row => {
    const reading = value(row)
    return reading === null ? [] : [reading]
  })
  const knownTotal = observed.length ? Number(observed.reduce((sum, reading) => sum + reading, 0).toFixed(9)) : null
  return { knownTotal, knownRows: observed.length, unknownRows: rows.length - observed.length }
}

function summarize(rows: Episode[], cap: number) {
  const resolved = rows.filter(row => row.officialResolved)
  const indexed = rows.filter(row => !row.usageUnknown && row.inputTokens !== null && row.cacheReadTokens !== null)
  const cache = totals(indexed, row => row.cacheReadTokens)
  const cacheEligibleInput = totals(indexed, row => row.inputTokens)
  const cost = totals(rows, row => row.usageUnknown ? null : row.costUsdEstimate)
  const overCap = rows.filter(row => !row.usageUnknown && row.inputTokens !== null && row.outputTokens !== null && row.inputTokens + row.outputTokens > cap)
  return {
    total: rows.length,
    officialResolved: resolved.length,
    wilson95: wilsonInterval(resolved.length, rows.length),
    completedAndResolved: resolved.filter(row => row.status === 'completed').length,
    budgetStoppedAndResolved: resolved.filter(row => row.status === 'budget').length,
    budgetStopped: rows.filter(row => row.status === 'budget').length,
    officialEmptyPatches: rows.filter(row => row.officialEmptyPatch).length,
    officialArtifacts: Object.fromEntries(artifacts.map(kind => [kind, rows.filter(row => row.officialArtifact === kind).length])),
    requests: totals(rows, row => row.requests),
    inputTokens: totals(rows, row => row.usageUnknown ? null : row.inputTokens),
    outputTokens: totals(rows, row => row.usageUnknown ? null : row.outputTokens),
    cacheReadTokens: totals(rows, row => row.usageUnknown ? null : row.cacheReadTokens),
    cacheReadShare: cache.knownTotal !== null && cacheEligibleInput.knownTotal ? cache.knownTotal / cacheEligibleInput.knownTotal : null,
    cacheReadShareCoverage: indexed.length,
    costUsdEstimate: cost,
    usdEstimatePerOfficialResolution: cost.unknownRows === 0 && resolved.length && cost.knownTotal !== null ? cost.knownTotal / resolved.length : null,
    overNominalTokenCap: overCap.length,
  }
}

export function recomputeSweHistory(input: unknown) {
  if (!record(input) || input.schemaVersion !== 1 || !Array.isArray(input.episodes) ||
    typeof input.nominalTokenCap !== 'number' || !Number.isSafeInteger(input.nominalTokenCap) || input.nominalTokenCap <= 0) {
    throw new Error('unsupported SWE-bench history dataset')
  }
  const source = input.source, configs = input.arms
  if (!record(source) || !label(source.runnerCommit) || !digest(source.manifestSha256) || !record(configs)) {
    throw new Error('missing frozen result provenance')
  }
  const configurations = Object.fromEntries(arms.map(arm => {
    const config = configs[arm]
    if (!record(config) || !label(config.model) || !label(config.config) || !digest(config.configSha256)) {
      throw new Error('invalid frozen arm configuration')
    }
    return [arm, { model: config.model, config: config.config, configSha256: config.configSha256 }]
  }))
  const episodes = input.episodes.map(validateEpisode)
  const grouped = new Map(arms.map(arm => [arm, episodes.filter(row => row.arm === arm)]))
  const results = new Map(arms.map(arm => [arm, new Map(grouped.get(arm)!.map(row => [row.id, row.officialResolved]))]))
  if (episodes.length !== 270 || arms.some(arm => grouped.get(arm)!.length !== 90 || results.get(arm)!.size !== 90)) {
    throw new Error('expected 90 unique matched episodes per arm')
  }
  const paired = ([first, second]: [Arm, Arm]) => {
    const outcome = pairedFourCell(results.get(first)!, results.get(second)!)
    const otherResolved = results.get(second)!
    const otherEmpty = new Set(grouped.get(second)!.filter(row => row.officialEmptyPatch).map(row => row.id))
    return { arms: [first, second], ...outcome, firstOnlyWithEmptySecond: grouped.get(first)!.filter(row =>
      row.officialResolved && otherResolved.get(row.id) === false && otherEmpty.has(row.id)).length }
  }
  const retained = grouped.get('baseline')!.filter(row => row.officialEmptyPatch && row.trackedPathsAfterStop !== null)
  const tracked = retained.filter(row => (row.trackedPathsAfterStop ?? 0) > 0)
  return {
    source: { runnerCommit: source.runnerCommit, manifestSha256: source.manifestSha256 },
    configurations,
    byArm: Object.fromEntries(arms.map(arm => [arm, summarize(grouped.get(arm)!, input.nominalTokenCap as number)])),
    paired: ([['full', 'baseline'], ['full', 'minimal'], ['minimal', 'baseline']] as [Arm, Arm][]).map(paired),
    baselinePostStopForensics: {
      observedEmptyPredictions: retained.length,
      withTrackedChanges: tracked.length,
      trackedChangesWhereFullOfficiallyResolved: tracked.filter(row => results.get('full')!.get(row.id)).length,
      identicalToAnotherOfficialArtifact: tracked.flatMap(row => row.postStopMatchesOfficialArm?.length
        ? [{ id: row.id, matchingArms: row.postStopMatchesOfficialArm }] : []),
      rescored: 0,
    },
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const source = process.argv[2] ?? path.resolve('docs', 'samples', 'swebench-history-20261101.json')
  const input: unknown = JSON.parse(await readFile(source, 'utf8'))
  console.log(JSON.stringify(recomputeSweHistory(input), null, 2))
}
