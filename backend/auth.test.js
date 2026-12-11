import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from './app.js'
import { hashPassword, verifyPassword } from './auth.js'
import http from 'node:http'

test('passwords are salted and verified', async () => {
  const hash = await hashPassword('a long password')
  assert.notEqual(hash, await hashPassword('a long password'))
  assert.equal(await verifyPassword('a long password', hash), true)
  assert.equal(await verifyPassword('incorrect', hash), false)
})

test('student course operations require a student session', async () => {
  const hash = await hashPassword('a long password')
  const queries = []
  const pool = { query: async (sql, args) => {
    queries.push([sql, args])
    if (sql.startsWith('SELECT id')) return { rows: [{ id: 42, user_type: args[0].startsWith('faculty') ? 'faculty' : 'student', password_hash: hash }] }
    return { rows: [] }
  } }
  const server = createApp(pool).listen(0)
  await new Promise(resolve => server.once('listening', resolve))
  const request = (path, { method = 'GET', cookie, body } = {}) => new Promise((resolve, reject) => {
    const req = http.request({ port: server.address().port, path, method, headers: { ...(cookie ? { cookie } : {}), ...(body ? { 'content-type': 'application/json' } : {}) } }, res => {
      res.resume(); res.on('end', () => resolve({ status: res.statusCode, cookie: res.headers['set-cookie']?.[0]?.split(';')[0] }))
    })
    req.on('error', reject); req.end(body ? JSON.stringify(body) : undefined)
  })
  const login = (email, userType, password = 'a long password') => request('/api/sign-in', { method: 'POST', body: { email, userType, password } })
  try {
    assert.equal((await request('/api/student/courses')).status, 401)
    assert.equal((await request('/api/student/courses', { method: 'POST', body: { course: 'MEAN stack' } })).status, 401)
    assert.equal((await login('student@example.com', 'student', 'incorrect')).status, 401)
    const faculty = await login('faculty@example.com', 'faculty')
    assert.equal((await request('/api/student/courses', { cookie: faculty.cookie })).status, 403)
    assert.equal((await request('/api/student/courses', { method: 'POST', cookie: faculty.cookie, body: { course: 'MEAN stack' } })).status, 403)
    const student = await login('student@example.com', 'student')
    const cookie = student.cookie
    assert.equal((await request('/api/student/courses', { cookie })).status, 200)
    const add = await request('/api/student/courses', { method: 'POST', cookie, body: { course: 'MEAN stack' } })
    assert.equal(add.status, 204)
    assert.deepEqual(queries.at(-1)[1], [42, 'MEAN stack'])
  } finally { await new Promise(resolve => server.close(resolve)) }
})
