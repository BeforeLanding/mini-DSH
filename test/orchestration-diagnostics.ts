import fs from 'node:fs/promises'
import path from 'node:path'
import type { TestContext } from 'node:test'
import { loadOrchestration } from '../src/orchestration/inspect.js'

// These fixtures contain synthetic requests and outputs only. Report evidence before t.after removes it.
export async function diagnoseOrchestration(t: TestContext, directory: string) {
  const { events, state } = await loadOrchestration(directory)
  const failures = state.verifications.filter(item => item.exitCode !== 0)
  for (const { logRef } of failures) {
    if (!logRef || !/^sha256:[a-f0-9]{64}$/.test(logRef)) continue
    t.diagnostic(await fs.readFile(path.join(directory, 'artifacts', logRef.replace(':', '-') + '.json'), 'utf8').catch(() => 'verification artifact unavailable'))
  }
  t.diagnostic(JSON.stringify(events.filter(event => ['attempt/finished', 'integration/finished', 'integration/conflict'].includes(event.type)).map(event => event.data)))
}
