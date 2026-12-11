import { readFile } from 'node:fs/promises'
import { pool } from './database.js'

try {
  await pool.query(await readFile(new URL('./migrations/001_accounts.sql', import.meta.url), 'utf8'))
  await pool.query(await readFile(new URL('./migrations/002_optional_legacy_course.sql', import.meta.url), 'utf8'))
  console.log('Account migration applied.')
} catch (error) {
  console.error('Account migration failed:', error.code || 'unknown')
  process.exitCode = 1
} finally {
  await pool.end()
}
