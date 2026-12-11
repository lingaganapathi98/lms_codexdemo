import { cpSync, mkdtempSync, symlinkSync, chmodSync, writeFileSync, appendFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const source = resolve(fileURLToPath(new URL('..', import.meta.url)))
const tempRoot = resolve(tmpdir())
const fixture = mkdtempSync(join(tempRoot, 'lms-quality-hook-'))
const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null' }
function run(command, args, expected = 0) {
  const result = spawnSync(command, args, { cwd: fixture, env, encoding: 'utf8' })
  if (result.status !== expected) throw new Error(`${command} ${args.join(' ')} exited ${result.status}:\n${result.stdout}\n${result.stderr}`)
  return `${result.stdout}\n${result.stderr}`
}
try {
  for (const dir of ['quality-hooks', 'frontend', 'backend', 'pdf-reader']) {
    cpSync(join(source, dir), join(fixture, dir), { recursive: true, filter: path => !['node_modules', 'dist'].includes(path.split(/[\\/]/).pop()) })
    if (dir !== 'quality-hooks') symlinkSync(join(source, dir, 'node_modules'), join(fixture, dir, 'node_modules'), 'junction')
  }
  cpSync(join(source, 'LMSPrd.pdf'), join(fixture, 'LMSPrd.pdf'))
  chmodSync(join(fixture, 'quality-hooks', 'pre-commit'), 0o755)
  writeFileSync(join(fixture, '.gitignore'), '**/node_modules/\n')
  run('git', ['init', '-q'])
  run('git', ['config', 'user.name', 'Hook Test'])
  run('git', ['config', 'user.email', 'hook-test@example.invalid'])
  run('git', ['config', 'core.autocrlf', 'false'])
  run('git', ['add', '.'])
  run('git', ['commit', '-qm', 'Fixture baseline'])
  run(process.execPath, ['quality-hooks/install.mjs'])
  appendFileSync(join(fixture, 'backend', 'auth.js'), '\n// Hook fixture.\n')
  run('git', ['add', 'backend/auth.js'])
  const passing = run('git', ['commit', '-qm', 'Passing fixture'])
  if (!passing.includes('[quality] All checks passed.')) throw new Error('Passing commit did not run the hook')
  appendFileSync(join(fixture, 'backend', 'auth.js'), '\nconst = ;\n')
  run('git', ['add', 'backend/auth.js'])
  const failing = run('git', ['commit', '-qm', 'Invalid fixture'], 1)
  if (!failing.includes('[quality] Failed: JavaScript syntax: backend/auth.js')) throw new Error(`Expected syntax failure, got:\n${failing}`)
  console.log('Hook integration passed: valid commit accepted and invalid JavaScript commit blocked.')
} finally {
  if (!resolve(fixture).startsWith(`${tempRoot}${sep}lms-quality-hook-`)) throw new Error('Refusing to remove unexpected fixture path')
  rmSync(fixture, { recursive: true, force: true })
}
