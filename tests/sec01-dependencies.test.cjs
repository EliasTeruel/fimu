/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const twilio = require('twilio')
const sharp = require('sharp')
const jwt = require('jsonwebtoken')

// Exercise Twilio -> qs -> Axios serialization with an in-memory adapter.
// No real credentials, sockets, provider messages or environment files.
test('updated Twilio dependencies preserve encoded messages and disable retries', async () => {
  const client = twilio('AC' + '0'.repeat(32), 'synthetic-token', { timeout: 5000, autoRetry: false })
  let calls = 0
  client.httpClient.axios.defaults.adapter = async config => {
    calls++
    assert.equal(config.method, 'post')
    assert.equal(config.timeout, 5000)
    assert.equal(config.maxRedirects, 0)
    const body = new URLSearchParams(config.data)
    assert.equal(body.get('Body'), 'Reserva sintética: ñ & + #1')
    assert.equal(body.get('From'), 'whatsapp:+15005550006')
    assert.equal(body.get('To'), 'whatsapp:+15005550007')
    return { status: 201, data: { sid: 'SM' + '0'.repeat(32), body: body.get('Body') }, headers: {}, config }
  }
  const result = await client.messages.create({ from: 'whatsapp:+15005550006', to: 'whatsapp:+15005550007', body: 'Reserva sintética: ñ & + #1' })
  assert.equal(result.body, 'Reserva sintética: ñ & + #1')
  assert.equal(calls, 1)
  client.httpClient.axios.defaults.adapter = async config => {
    calls++
    return { status: 429, data: { code: 20429, message: 'Synthetic limit' }, headers: {}, config }
  }
  await assert.rejects(client.messages.create({ from: 'whatsapp:+15005550006', to: 'whatsapp:+15005550007', body: 'Fixture' }), error => error.status === 429)
  assert.equal(calls, 2)
})

test('updated JWS chain verifies valid signatures and rejects altered payloads', () => {
  const token = jwt.sign({ fixture: true }, 'synthetic-key', { algorithm: 'HS256', noTimestamp: true })
  assert.equal(jwt.verify(token, 'synthetic-key', { algorithms: ['HS256'] }).fixture, true)
  const parts = token.split('.')
  parts[1] = Buffer.from(JSON.stringify({ fixture: false })).toString('base64url')
  assert.throws(() => jwt.verify(parts.join('.'), 'synthetic-key', { algorithms: ['HS256'] }), /invalid signature/)
})

test('updated native sharp decodes a benign SVG and produces a readable WebP', async () => {
  const input = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="red"/></svg>')
  const output = await sharp(input).resize(8, 8).webp().toBuffer()
  const metadata = await sharp(output).metadata()
  assert.equal(metadata.format, 'webp')
  assert.equal(metadata.width, 8)
  assert.equal(metadata.height, 8)
})
