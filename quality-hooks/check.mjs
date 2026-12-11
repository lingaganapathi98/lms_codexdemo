import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve, relative, isAbsolute } from 'node:path'

function run(label, command, args, cwd = process.cwd(), capture = false) {
  console.log(`\n[quality] ${label}`)
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', stdio: capture ? 'pipe' : 'inherit' })
  if (result.error || result.status !== 0) {
    if (capture && result.stderr) console.error(result.stderr.trim())
    console.error(`[quality] Failed: ${label}${result.error ? ` (${result.error.message})` : ''}`)
    process.exit(1)
  }
  return result.stdout
}

const root = run('Locate Git worktree', 'git', ['rev-parse', '--show-toplevel'], process.cwd(), true).trim()
process.chdir(root)
run('Check staged whitespace and merge markers', 'git', ['diff', '--cached', '--check', '--', '.', ':(exclude,glob)**/*.pdf', ':(exclude,glob)*.pdf'])
const staged = run('Find staged files', 'git', ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'], root, true).split('\0').filter(Boolean)
if (staged.length === 0) {
  console.log('[quality] No added or modified files to check.')
  process.exit(0)
}
// All file checks and project-wide checks use the working tree. Reject partially
// staged files so the checked version is the version being committed.
const unstaged = run('Check for unstaged changes in staged files', 'git', ['diff', '--name-only', '-z', '--', ...staged], root, true).split('\0').filter(Boolean)
if (unstaged.length) {
  console.error(`[quality] Stage or discard unstaged changes in these staged files before committing:\n${unstaged.join('\n')}`)
  process.exit(1)
}
for (const file of staged.filter(path => /\.(?:js|mjs|cjs)$/i.test(path))) {
  const full = resolve(root, file)
  const rel = relative(root, full)
  if (rel.startsWith('..') || isAbsolute(rel) || !existsSync(full)) {
    console.error(`[quality] Cannot inspect staged file: ${file}`)
    process.exit(1)
  }
  run(`JavaScript syntax: ${file}`, process.execPath, ['--check', full])
}
const frontend = resolve(root, 'frontend')
for (const dependency of ['node_modules/eslint/bin/eslint.js', 'node_modules/typescript/bin/tsc']) {
  if (!existsSync(resolve(frontend, dependency))) {
    console.error('[quality] Frontend dependencies missing. Run npm ci in frontend, backend, and pdf-reader.')
    process.exit(1)
  }
}
run('Frontend ESLint', process.execPath, [resolve(frontend, 'node_modules/eslint/bin/eslint.js'), '.', '--ext', 'ts,tsx', '--report-unused-disable-directives', '--max-warnings', '0'], frontend)
run('Frontend TypeScript', process.execPath, [resolve(frontend, 'node_modules/typescript/bin/tsc'), '--noEmit'], frontend)
run('Backend tests', process.execPath, ['--test'], resolve(root, 'backend'))
run('PDF reader integration test', process.execPath, ['test.js'], resolve(root, 'pdf-reader'))
console.log('\n[quality] All checks passed.')
