import pg from 'pg'

// pg also reads PGPASSWORD, PGPASSFILE and PGSSLMODE from the environment.
export const pool = new pg.Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || 'postgres',
  user: process.env.PGUSER || 'postgres',
  connectionTimeoutMillis: 5000,
})

export async function checkConnection(database = pool) {
  await database.query('SELECT 1')
}
