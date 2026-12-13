import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import test from 'node:test'

test('historical Viewer projections preserve frozen official scoring and provider usage', async () => {
  const load = async (name: string) => JSON.parse(await fs.readFile(new URL(`../../docs/samples/${name}.json`, import.meta.url), 'utf8'))
  const history = await load('swebench-history-20261101')
  type Episode = { id: string; arm: string; officialResolved: boolean; inputTokens: number; outputTokens: number; requests: number; cacheReadTokens: number; rescoredOutcome: unknown }
  const episodes: Episode[] = history.episodes
  for (const name of ['astropy-13236', 'matplotlib-24570', 'scikit-learn-10297']) {
    const sample = await load('trace-' + name)
    assert.equal(sample.source, 'historical-derived')
    assert.equal(sample.integrity.complete, false)
    const instance = sample.events[0].fields.instance
    const full = episodes.find(row => row.id === instance && row.arm === 'full')
    assert.ok(full)
    assert.equal(sample.metrics.model, history.arms.full.model)
    assert.equal(sample.metrics.providerTokens, full.inputTokens + full.outputTokens)
    assert.equal(sample.metrics.requests, full.requests)
    assert.equal(sample.metrics.cacheReadTokens, full.cacheReadTokens)
    const score = sample.events.find((event: { runId: string; fields?: { officialResolved?: boolean } }) =>
      event.runId === 'full' && event.fields?.officialResolved !== undefined)
    assert.equal(score.fields.officialResolved, full.officialResolved)
  }
  const astropy = await load('trace-astropy-13236')
  const baseline = episodes.find(row => row.id === 'astropy__astropy-13236' && row.arm === 'baseline')
  assert.ok(baseline)
  assert.equal(astropy.events[4].fields.officialResolved, baseline.officialResolved)
  assert.equal(astropy.events[4].fields.rescoredOutcome, baseline.rescoredOutcome)
})
