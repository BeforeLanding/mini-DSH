import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { recomputeSweHistory } from '../scripts/swebench/recompute-history.js'

async function evidence() {
  return JSON.parse(await readFile(new URL('../../docs/samples/swebench-history-20261101.json', import.meta.url), 'utf8'))
}

test('public history reproduces all official arms and separates post-stop workspace evidence', async () => {
  const result = recomputeSweHistory(await evidence())
  assert.deepEqual(['baseline', 'minimal', 'full'].map(arm => result.byArm[arm].officialResolved), [57, 61, 74])
  assert.deepEqual(['baseline', 'minimal', 'full'].map(arm => result.byArm[arm].budgetStoppedAndResolved), [1, 31, 25])
  assert.deepEqual(result.paired.map(pair => [pair.onlyA, pair.onlyB]), [[18, 1], [14, 1], [10, 6]])
  assert.equal(result.paired[0]?.mcnemarExactP, 0.0000762939453125)
  assert.deepEqual(result.baselinePostStopForensics, {
    observedEmptyPredictions: 29, withTrackedChanges: 18, trackedChangesWhereFullOfficiallyResolved: 13,
    identicalToAnotherOfficialArtifact: [{ id: 'astropy__astropy-13236', matchingArms: ['minimal', 'full'] }], rescored: 0,
  })
})

test('history rejects unmatched episodes and preserves unknown usage distinctly from zero', async () => {
  const document = await evidence()
  document.episodes[0].cacheReadTokens = null
  const result = recomputeSweHistory(document)
  assert.equal(result.byArm.baseline.cacheReadTokens.unknownRows, 1)
  assert.equal(result.byArm.baseline.cacheReadShareCoverage, 89)
  const original = document.episodes[0].id
  document.episodes[0].id = 'example__example-12345'
  assert.throws(() => recomputeSweHistory(document), /paired arms must cover the same instances/)
  document.episodes[0].id = original
  document.episodes[0].rescoredOutcome = true
  assert.throws(() => recomputeSweHistory(document), /nonhistorical/)
})
