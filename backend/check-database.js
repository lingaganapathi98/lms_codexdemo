import { checkConnection, pool } from './database.js'

try {
  await checkConnection()
  console.log('PostgreSQL connection succeeded.')
} catch {
  console.error('PostgreSQL connection failed. Check connection settings and database access.')
  process.exitCode = 1
} finally {
  await pool.end()
}
