import fs from 'node:fs'
import { win32 as windowsPath } from 'node:path'
import { runCommand } from './command-runner.js'
import type { CommandOptions, CommandResult } from './command-runner.js'

type Shell = 'bash' | 'sh'
interface ShellSystem {
  platform: NodeJS.Platform
  env: NodeJS.ProcessEnv
  isFile: (file: string) => boolean
}

function isFile(file: string) {
  try { return fs.statSync(file).isFile() } catch { return false }
}

function windowsDirectory(value?: string) {
  const directory = value?.trim().replace(/^"(.*)"$/, '$1')
  if (directory && windowsPath.isAbsolute(directory) && windowsPath.parse(directory).root.length > 1)
    return windowsPath.normalize(directory)
}

export function resolveHostShell(shell: Shell, configured?: string, system: ShellSystem = { platform: process.platform, env: process.env, isFile }) {
  if (configured !== undefined) return configured
  if (system.platform !== 'win32') return shell === 'bash' ? 'bash' : '/bin/sh'

  const env = new Map(Object.entries(system.env).map(([name, value]) => [name.toLowerCase(), value]))
  const findBash = (root: string) => ['bin', 'usr\\bin'].map(directory => windowsPath.join(root, directory, 'bash.exe')).find(system.isFile)
  const programDirectories = [env.get('programfiles'), env.get('programw6432'), env.get('programfiles(x86)'), 'C:\\Program Files']
  for (const value of programDirectories) {
    const directory = windowsDirectory(value)
    if (!directory) continue
    const bash = findBash(windowsPath.join(directory, 'Git'))
    if (bash) return bash
  }
  const localAppData = windowsDirectory(env.get('localappdata'))
  if (localAppData) {
    const bash = findBash(windowsPath.join(localAppData, 'Programs', 'Git'))
    if (bash) return bash
  }
  for (const entry of (env.get('path') ?? '').split(';')) {
    const directory = windowsDirectory(entry)
    if (!directory) continue
    // Git for Windows exposes cmd, bin or usr/bin. Its installation marker distinguishes
    // these from Windows system and Store Bash launchers, which may enter WSL.
    const parent = windowsPath.dirname(directory)
    for (const root of [directory, parent, windowsPath.dirname(parent)]) {
      if (!system.isFile(windowsPath.join(root, 'git-bash.exe'))) continue
      const bash = findBash(root)
      if (bash) return bash
    }
  }
}

export async function runHostShell(input: Omit<CommandOptions, 'executable' | 'args'> & { shell: Shell; executable?: string },
  runner?: (options: CommandOptions) => Promise<CommandResult>) {
  const { shell, executable: configured, ...options } = input
  options.signal.throwIfAborted()
  const executable = resolveHostShell(shell, configured)
  if (executable === undefined && !runner) {
    const result: CommandResult = {
      type: 'command', version: 1, command: options.command, cwd: options.cwd,
      status: 'spawn_error', exitCode: null, signal: null, durationMs: 0, timedOut: false, cancelled: false,
      stdout: { text: '', bytes: 0, truncated: false }, stderr: { text: '', bytes: 0, truncated: false },
      error: "Git Bash was not found. Install Git for Windows or add its cmd or bin directory to this process's PATH.",
    }
    return { executable, result }
  }
  // An injected runner may supply its own shell in Docker or WSL, even when no host Git Bash is installed.
  const result = await (runner ?? runCommand)({ ...options, executable: executable ?? shell, args: [shell === 'bash' ? '-lc' : '-c', options.command] })
  if (!runner && result.status === 'spawn_error') {
    const detail = result.error ? ` (${result.error})` : ''
    return { executable, result: { ...result, error: `Could not start shell ${JSON.stringify(executable)}${detail}. Check the interpreter path and permissions.` } }
  }
  return { executable, result }
}
