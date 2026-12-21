// Smoke-test the actual static files without a server, model or JS dependencies.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const chrome = process.env.CHROME_PATH || (process.platform === 'win32'
  ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome')
const url = pathToFileURL(resolve(process.argv[2] || 'demo', 'index.html')).href
const historical = name => {
  const trace = JSON.parse(readFileSync('docs/samples/trace-' + name + '.json', 'utf8'))
  assert.equal(trace.source, 'historical-derived')
  return trace.events
}
const profile = mkdtempSync(join(tmpdir(), 'mini-dsh-browser-'))
try {
  for (const [step, expected] of [
    ['timeout/1', '双客户端契约测试'],
    ['timeout/5', '14 项通过'],
    ['astropy/4', historical('astropy-13236').at(-1).fields.watchdogSignal],
    ['matplotlib/2', historical('matplotlib-24570')[2].fields.reportedPassed + ' 通过'],
    ['sklearn/4', historical('scikit-learn-10297')[4].fields.providerTokensAfter.toLocaleString('en-US') + ' Token'],
    ['unknown/999', '双客户端契约测试'],
  ]) {
    const output = execFileSync(chrome, ['--headless', '--disable-gpu', '--no-first-run',
      '--disable-background-networking', '--user-data-dir=' + profile, '--dump-dom', url + '#' + step],
    { encoding: 'utf8', windowsHide: true, timeout: 30000, stdio: ['ignore', 'pipe', 'pipe'] })
    const article = output.match(/<article>([\s\S]*?)<\/article>/)?.[1]
    assert.ok(article?.includes(expected), step + ' should render ' + expected)
    console.log('PASS', step, expected)
  }
} finally {
  rmSync(profile, { recursive: true, force: true, maxRetries: 4 })
}
