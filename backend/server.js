import { createApp } from './app.js'
import { pool } from './database.js'

const port = Number(process.env.PORT || 3001)
createApp(pool).listen(port, () => console.log(`Registration API listening on port ${port}`))
