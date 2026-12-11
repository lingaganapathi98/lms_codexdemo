import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

function git(...args) {
  return spawnSync('git', args, { encoding: 'utf8' })
}
const root = git('rev-parse', '--show-toplevel')
if (root.status !== 0) {
  console.error('Installation requires an existing Git worktree. Initialize or clone the repository first.')
  process.exit(1)
}
const current = git('config', '--get', 'core.hooksPath')
if (current.status !== 0 && current.status !== 1) {
  console.error('Could not read core.hooksPath:', current.stderr.trim())
  process.exit(1)
}
if (current.stdout.trim() && current.stdout.trim() !== 'quality-hooks') {
  console.error(`Existing core.hooksPath is ${current.stdout.trim()}; integrate the hook manually instead of replacing it.`)
  process.exit(1)
}
const hookPath = git('rev-parse', '--git-path', 'hooks/pre-commit')
if (hookPath.status !== 0) {
  console.error('Could not locate the existing Git hooks directory.')
  process.exit(1)
}
if (!current.stdout.trim() && existsSync(resolve(process.cwd(), hookPath.stdout.trim()))) {
  console.error('An existing pre-commit hook was found; integrate quality-hooks/pre-commit manually instead of replacing it.')
  process.exit(1)
}
const result = git('config', '--local', 'core.hooksPath', 'quality-hooks')
if (result.status !== 0) {
  console.error('Could not configure core.hooksPath:', result.stderr.trim())
  process.exit(1)
}
console.log('Installed quality-hooks as the local Git hooks directory.')
