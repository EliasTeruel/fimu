/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict')
const fs = require('node:fs')
const origin = 'http://127.0.0.1:3101'
const results = []
async function check(name, run) {
  await run()
  results.push({ name, passed: true })
  console.log('PASS', name)
}
async function main() {
  for (const pathname of ['/', '/accesorios', '/carrito', '/login']) {
    await check(`HTML ${pathname}`, async () => {
      const r = await fetch(origin + pathname)
      assert.equal(r.status, 200)
      assert.match(r.headers.get('content-type'), /text\/html/)
      assert.ok((await r.text()).includes('/_next/'))
    })
  }
  await check('RSC public navigation', async () => {
    const r = await fetch(origin + '/accesorios', { headers: { RSC: '1' } })
    assert.equal(r.status, 200)
    assert.match(r.headers.get('content-type'), /text\/x-component/)
  })
  await check('Guest cookie bootstrap and reuse without database', async () => {
    const r = await fetch(origin + '/api/sesion', { method: 'POST' })
    assert.equal(r.status, 200)
    assert.equal(r.headers.get('cache-control'), 'no-store')
    const cookie = r.headers.get('set-cookie')
    assert.match(cookie, /HttpOnly/i)
    assert.match(cookie, /SameSite=lax/i)
    assert.match(cookie, /Secure/i)
    const first = await r.json()
    assert.match(first.sessionId, /^[a-f0-9]{64}$/)
    const next = await fetch(origin + '/api/sesion', { method: 'POST', headers: { Cookie: cookie.split(';')[0] } })
    assert.deepEqual(await next.json(), first)
    // Never persist or print cookies or generated session identifiers.
  })
  await check('Anonymous admin navigation redirects to login', async () => {
    const r = await fetch(origin + '/admin', { redirect: 'manual' })
    assert.equal(r.status, 307)
    assert.equal(new URL(r.headers.get('location'), origin).pathname, '/login')
  })
  // GET /api/productos is public (redacted); only its write method requires admin.
  for (const pathname of ['/api/carrito', '/api/carrito/count', '/api/test-db', '/api/configuracion/reservas']) {
    await check(`Anonymous API denied ${pathname}`, async () => {
      const r = await fetch(origin + pathname)
      assert.equal(r.status, 401)
    })
  }
  await check('Anonymous product creation denied before database', async () => {
    const r = await fetch(origin + '/api/productos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
    assert.equal(r.status, 401)
  })
  await check('Forged guest identity denied before database', async () => {
    const r = await fetch(origin + '/api/carrito?sessionId=forged')
    assert.equal(r.status, 403)
  })
  fs.writeFileSync('output/sec01/http-smoke.json', JSON.stringify(results, null, 2))
}
main().catch(error => { console.error(error.message); process.exitCode = 1 })
