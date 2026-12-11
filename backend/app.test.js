import { test } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { createApp } from './app.js'

test('chatbot validates questions and returns grounded excerpts or the fallback', async () => {
  const server = createApp({}).listen(0)
  await new Promise(resolve => server.once('listening', resolve))
  const post = body => new Promise((resolve, reject) => {
    const req = http.request({ port: server.address().port, path: '/api/chatbot', method: 'POST', headers: { 'content-type': 'application/json' } }, res => {
      let result = ''; res.on('data', chunk => { result += chunk }); res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(result) }))
    })
    req.on('error', reject); req.end(JSON.stringify(body))
  })
  try {
    assert.equal((await post({ question: ' ' })).status, 400)
    assert.equal((await post({ question: 'x'.repeat(1001) })).status, 400)
    const journey = await post({ question: 'What is the learner journey?' })
    assert.equal(journey.status, 200)
    assert.equal(journey.body.page, 2)
    assert.match(journey.body.answer, /checkout.*completion certificate/)
    const certificates = await post({ question: 'What are the certificate requirements?' })
    assert.equal(certificates.body.page, 3)
    assert.match(certificates.body.answer, /100% required lessons/)
    const catalog = await post({ question: 'What is the proposed course catalog?' })
    assert.equal(catalog.body.page, 4)
    assert.match(catalog.body.answer, /require business approval/)
    for (const question of ['What is the refund window?', 'What is the capital of France?', 'What is the learner journey and refund window?']) {
      assert.deepEqual(await post({ question }), { status: 200, body: { answer: 'Data in PDF file is insufficient to answer this question.' } })
    }
  } finally { await new Promise(resolve => server.close(resolve)) }
})

test('registration validates and inserts with parameters, including duplicate handling', async () => {
  const calls = []
  const pool = { query: async (...args) => { calls.push(args); if (args[1][0] === 'Duplicate') throw Object.assign(new Error('duplicate'), { code: '23505' }); return { rowCount: 1 } } }
  const server = createApp(pool).listen(0)
  await new Promise(resolve => server.once('listening', resolve))
  const post = body => new Promise((resolve, reject) => {
    const req = http.request({ port: server.address().port, path: '/api/registrations', method: 'POST', headers: { 'content-type': 'application/json' } }, res => { res.resume(); res.on('end', () => resolve(res.statusCode)) })
    req.on('error', reject); req.end(JSON.stringify(body))
  })
  try {
    const valid = { name: 'Jane Doe', email: 'jane@example.com', location: 'London', userType: 'student', remarks: 'Hello', password: 'a long password' }
    assert.equal(await post({ ...valid, name: 'Jane1' }), 400)
    assert.equal(await post({ ...valid, location: 'x'.repeat(201) }), 400)
    assert.equal(await post({ ...valid, course: 'MEAN stack' }), 400)
    assert.equal(await post(valid), 201)
    assert.deepEqual(calls[0][1].slice(0, 5), ['Jane Doe', 'jane@example.com', 'London', 'student', 'Hello'])
    assert.notEqual(calls[0][1][5], valid.password)
    assert.doesNotMatch(calls[0][0], /\bcourse\b/)
    assert.equal(await post({ ...valid, name: 'Duplicate' }), 409)
  } finally { await new Promise(resolve => server.close(resolve)) }
})

test('dashboard returns aggregate counts and handles database errors', async () => {
  let fail = false
  const data = { courses: [{ label: 'MEAN stack', count: 2 }], locations: [{ label: 'London', count: 2 }] }
  const app = createApp({ query: async () => { if (fail) throw new Error('offline'); return { rows: [data] } } })
  const server = app.listen(0)
  await new Promise(resolve => server.once('listening', resolve))
  const get = () => new Promise((resolve, reject) => {
    http.get({ port: server.address().port, path: '/api/dashboard' }, res => { let body = ''; res.on('data', chunk => { body += chunk }); res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) })) }).on('error', reject)
  })
  try {
    assert.deepEqual(await get(), { status: 200, body: data })
    fail = true
    const response = await get()
    assert.equal(response.status, 500)
    assert.match(response.body.error, /unavailable/)
  } finally { await new Promise(resolve => server.close(resolve)) }
})
