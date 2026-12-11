import express from 'express'
import { randomBytes } from 'node:crypto'
import { hashPassword, verifyPassword } from './auth.js'
import { answerQuestion } from './chatbot.js'

const catalog = ['MEAN stack', 'MERN stack', 'Full stack', 'Angular']
const userTypes = new Set(['student', 'faculty', 'admin'])

export function createApp(pool) {
  const app = express()
  const sessions = new Map()
  const attempts = new Map()
  app.use(express.json({ limit: '16kb' }))
  app.post('/api/chatbot', (req, res) => {
    if (typeof req.body?.question !== 'string' || !req.body.question.trim() || req.body.question.length > 1000) return res.status(400).json({ error: 'Enter a question of up to 1,000 characters.' })
    try { return res.json(answerQuestion(req.body.question)) }
    catch { return res.status(503).json({ error: 'Document assistant unavailable.' }) }
  })
  // Cookie-authenticated mutations accept only same-origin browser requests.
  app.use('/api', (req, res, next) => {
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('Origin')) {
      try { if (new URL(req.get('Origin')).host !== req.get('Host')) return res.status(403).json({ error: 'Request origin is not allowed.' }) } catch { return res.sendStatus(403) }
    }
    next()
  })
  function student(req, res, next) {
    const token = (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('session='))?.slice(8)
    const session = sessions.get(token)
    if (!session || session.expires < Date.now()) { if (token) sessions.delete(token); return res.status(401).json({ error: 'Please sign in.' }) }
    if (session.userType !== 'student') return res.status(403).json({ error: 'Student access required.' })
    req.studentId = session.userId
    next()
  }
  app.post('/api/sign-in', async (req, res) => {
    const { email, password, userType } = req.body ?? {}
    if (typeof email !== 'string' || email.length > 255 || typeof password !== 'string' || password.length > 128 || !userTypes.has(userType)) return res.status(400).json({ error: 'Please check your details.' })
    const now = Date.now()
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key)
    const key = req.ip
    const attempt = attempts.get(key) || { count: 0, until: now + 15 * 60 * 1000 }
    if (attempt.count >= 10) return res.status(429).json({ error: 'Too many attempts. Try again later.' })
    attempt.count++; attempts.set(key, attempt)
    try {
      const result = await pool.query('SELECT id, user_type, password_hash FROM public.user_table WHERE lower(btrim(email)) = lower(btrim($1)) AND password_hash IS NOT NULL', [email])
      const user = result.rows[0]
      if (!user || user.user_type !== userType || !(await verifyPassword(password, user.password_hash))) return res.status(401).json({ error: 'Invalid email, password or user type.' })
      attempts.delete(key)
      for (const [token, session] of sessions) if (session.expires <= now) sessions.delete(token)
      const token = randomBytes(32).toString('hex')
      sessions.set(token, { userId: user.id, userType: user.user_type, expires: now + 8 * 60 * 60 * 1000 })
      res.set('Cache-Control', 'no-store')
      res.cookie('session', token, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/api', maxAge: 8 * 60 * 60 * 1000 })
      return res.json({ userType: user.user_type })
    } catch (error) { console.error('Sign-in database error:', error.code || 'unknown'); return res.status(500).json({ error: 'Sign in is unavailable.' }) }
  })
  app.post('/api/sign-out', (req, res) => {
    const token = (req.headers.cookie || '').split(';').map(part => part.trim()).find(part => part.startsWith('session='))?.slice(8)
    if (token) sessions.delete(token)
    res.clearCookie('session', { path: '/api', sameSite: 'strict', secure: process.env.NODE_ENV === 'production' })
    res.sendStatus(204)
  })
  app.get('/api/student/courses', student, async (req, res) => {
    try {
      const result = await pool.query('SELECT course FROM public.student_courses WHERE user_id = $1 ORDER BY course', [req.studentId])
      res.set('Cache-Control', 'no-store').json({ catalog, selected: result.rows.map(row => row.course) })
    } catch (error) { console.error('Course database error:', error.code || 'unknown'); res.status(500).json({ error: 'Courses are unavailable.' }) }
  })
  app.post('/api/student/courses', student, async (req, res) => {
    if (!catalog.includes(req.body?.course)) return res.status(400).json({ error: 'Choose a listed course.' })
    try {
      await pool.query('INSERT INTO public.student_courses (user_id, course) VALUES ($1, $2) ON CONFLICT DO NOTHING', [req.studentId, req.body.course])
      res.sendStatus(204)
    } catch (error) { console.error('Course database error:', error.code || 'unknown'); res.status(500).json({ error: 'Could not add course.' }) }
  })
  app.get('/api/dashboard', async (_req, res) => {
    try {
      const result = await pool.query(`SELECT
        (SELECT COALESCE(json_agg(c ORDER BY c.count DESC, c.label), '[]'::json) FROM
          (SELECT course AS label, COUNT(*)::int AS count FROM user_table WHERE course IS NOT NULL GROUP BY course) c) AS courses,
        (SELECT COALESCE(json_agg(l ORDER BY l.count DESC, l.label), '[]'::json) FROM
          (SELECT MIN(TRIM(location)) AS label, COUNT(*)::int AS count FROM user_table GROUP BY LOWER(TRIM(location))) l) AS locations`)
      res.set('Cache-Control', 'no-store')
      return res.json(result.rows[0])
    } catch (error) {
      console.error('Dashboard database error:', error.code || 'unknown')
      return res.status(500).json({ error: 'Dashboard data is unavailable. Please try again later.' })
    }
  })
  app.post('/api/registrations', async (req, res) => {
    const { name, email, location, userType, remarks = '', password } = req.body ?? {}
    if (Object.hasOwnProperty.call(req.body ?? {}, 'course')) return res.status(400).json({ error: 'Courses can be added after student sign-in.' })
    if (![name, email, location, userType, remarks, password].every(value => typeof value === 'string')) return res.status(400).json({ error: 'All required fields must be provided.' })
    const values = [name.trim(), email.trim(), location.trim()]
    const [cleanName, cleanEmail, cleanLocation] = values
    if (!cleanName || cleanName.length > 255 || !/^[\p{L}\p{M} .'-]+$/u.test(cleanName) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 255 || !cleanLocation || cleanLocation.length > 200 || !userTypes.has(userType) || remarks.length > 2000 || password.length < 12 || password.length > 128) return res.status(400).json({ error: 'Please check your details. Passwords must contain 12–128 characters.' })
    try {
      const passwordHash = await hashPassword(password)
      const result = await pool.query('INSERT INTO public.user_table (username, email, location, user_type, remarks, password_hash) SELECT $1, $2, $3, $4, $5, $6 WHERE NOT EXISTS (SELECT 1 FROM public.user_table WHERE lower(btrim(email)) = lower(btrim($2)))', [...values, userType, remarks || null, passwordHash])
      if (result.rowCount === 0) return res.status(409).json({ error: 'That name or account email is already registered.' })
      return res.status(201).json({ message: 'Registration submitted successfully.' })
    } catch (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'That name or account email is already registered.' })
      console.error('Registration database error:', error.code || 'unknown')
      return res.status(500).json({ error: 'Registration is unavailable. Please try again later.' })
    }
  })
  return app
}
