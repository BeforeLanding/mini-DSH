import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveHostShell, runHostShell } from '../src/core/host-shell.js'

function windows(env: NodeJS.ProcessEnv, files: string[]) {
  const available = new Set(files.map(file => file.toLowerCase()))
  return { platform: 'win32' as const, env, isFile: (file: string) => available.has(file.toLowerCase()) }
}

test('host shells select Git Bash when either WSL or Git Bash comes first in Windows PATH', () => {
  const gitDirectory = String.raw`C:\Program Files\Git\bin`
  const wslDirectory = String.raw`C:\Windows\System32`
  const gitBash = String.raw`C:\Program Files\Git\bin\bash.exe`
  const wslBash = String.raw`C:\Windows\System32\bash.exe`
  for (const path of [`${wslDirectory};${gitDirectory}`, `${gitDirectory};${wslDirectory}`]) {
    const system = windows({ Path: path, ProgramFiles: String.raw`C:\Program Files` }, [wslBash, gitBash])
    assert.equal(resolveHostShell('bash', undefined, system), gitBash)
    assert.equal(resolveHostShell('sh', undefined, system), gitBash)
  }
})

test('Windows host shells recognize custom Git homes with spaces and expose an unavailable interpreter', () => {
  const root = String.raw`D:\Portable Git`
  const appAlias = String.raw`C:\Users\runner\AppData\Local\Microsoft\WindowsApps`
  const system32 = String.raw`C:\Windows\System32`
  const installed = [`${root}\\git-bash.exe`, `${root}\\usr\\bin\\bash.exe`, `${system32}\\bash.exe`, `${appAlias}\\bash.exe`]
  assert.equal(resolveHostShell('sh', undefined, windows({ PATH: `${system32};${appAlias};"${root}\\cmd"` }, installed)), `${root}\\usr\\bin\\bash.exe`)
  const aliasesOnly = windows({ PATH: `${system32};${appAlias}` }, installed)
  assert.equal(resolveHostShell('bash', undefined, aliasesOnly), undefined)
  const override = String.raw`E:\Selected Program\bash.exe`
  assert.equal(resolveHostShell('sh', override, aliasesOnly), override)
})

test('POSIX defaults keep Bash tools and sh orchestration distinct', () => {
  const system = { platform: 'linux' as const, env: {}, isFile: () => assert.fail('POSIX uses existing shell defaults') }
  assert.equal(resolveHostShell('bash', undefined, system), 'bash')
  assert.equal(resolveHostShell('sh', undefined, system), '/bin/sh')
  assert.equal(resolveHostShell('bash', '/bin/zsh', system), '/bin/zsh')
})

test('host selection preserves command args and env at an explicitly supplied runner boundary', async () => {
  const configured = process.execPath
  const command = 'printf "hello world"'
  const signal = new AbortController().signal
  const env = { CUSTOM_TEST_VALUE: 'synthetic' }
  const { result, executable } = await runHostShell({ shell: 'bash', executable: configured, command, cwd: process.cwd(), signal, env }, async options => {
    assert.equal(options.executable, configured)
    assert.deepEqual(options.args, ['-lc', command])
    assert.equal(options.signal, signal)
    assert.equal(options.env, env)
    return { type: 'command', version: 1, command, cwd: process.cwd(), status: 'exited', exitCode: 0,
      signal: null, durationMs: 1, timedOut: false, cancelled: false,
      stdout: { text: 'hello world', bytes: 11, truncated: false }, stderr: { text: '', bytes: 0, truncated: false } }
  })
  assert.equal(executable, configured)
  assert.equal(result.stdout.text, 'hello world')
})
