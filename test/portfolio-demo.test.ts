import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import test from 'node:test'
import { runPortfolioDemo } from '../src/app/portfolio-demo.js'

test('offline trace demo reopens a budget-stopped task and independently accepts only the shared fix', async () => {
  const result = await runPortfolioDemo()
  try {
    const { evidence } = result
    assert.deepEqual(evidence.runs.map(run => run.status), ['max_steps', 'completed'])
    assert.equal(evidence.runs[1].previousRunId, evidence.runs[0].runId)
    assert.deepEqual(evidence.checks.map(check => check.exitCode), [0, 1, 0, 0])
    assert.equal(evidence.independent.callerOnly.exitCode, 1)
    assert.equal(evidence.independent.final.exitCode, 0)

    const text = await fs.readFile(result.patchPath, 'utf8')
    assert.match(text, /diff --git a\/src\/timeout\.mjs b\/src\/timeout\.mjs/)
    assert.doesNotMatch(text, /diff --git .*http\.mjs/)
    const report = await fs.readFile(result.reportPath, 'utf8')
    assert.match(report, /Restore the default timeout in both clients/)
    assert.match(report, /"source":"scripted"/)
    assert.ok((await fs.stat(result.eventsPath)).size > 0)
  } finally {
    await fs.rm(result.directory, { recursive: true, force: true })
  }
})
