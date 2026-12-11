import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkConnection, pool } from './database.js'

test('connection check issues a read-only query and propagates failures', async () => {
  const queries = []
  await checkConnection({ query: async sql => { queries.push(sql) } })
  assert.deepEqual(queries, ['SELECT 1'])
  await assert.rejects(checkConnection({ query: async () => { throw new Error('offline') } }), /offline/)
  await pool.end()
})
