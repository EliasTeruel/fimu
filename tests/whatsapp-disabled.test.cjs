/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { fixture } = require('./helpers.cjs')

for (const flag of [undefined, 'false', '', 'TRUE']) {
  test(`WhatsApp disabled for flag ${String(flag)} before reading payload`, async (t) => {
    const previous = process.env.RESERVA_WHATSAPP_ENABLED
    t.after(() => {
      if (previous === undefined) delete process.env.RESERVA_WHATSAPP_ENABLED
      else process.env.RESERVA_WHATSAPP_ENABLED = previous
    })
    if (flag === undefined) delete process.env.RESERVA_WHATSAPP_ENABLED
    else process.env.RESERVA_WHATSAPP_ENABLED = flag
    const f = fixture({ user: { id: 'admin-test' }, admin: true })
    const response = await f.load('app/api/notificaciones/whatsapp/route.ts').POST({
      json() { throw new Error('Payload must not be read while disabled') },
    })
    assert.equal(response.status, 503)
    assert.match((await response.json()).error, /desactivadas/)
  })
}
for (const [user, admin, status] of [[null, false, 401], [{ id: 'user-test' }, false, 403]]) {
  test(`WhatsApp checks authorization first: ${status}`, async () => {
    const f = fixture({ user, admin })
    const response = await f.load('app/api/notificaciones/whatsapp/route.ts').POST({
      json() { throw new Error('Unauthorized payload') },
    })
    assert.equal(response.status, status)
  })
}
