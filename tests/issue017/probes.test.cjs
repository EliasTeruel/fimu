/* eslint-disable @typescript-eslint/no-require-imports */
// Audit probes assert observed behavior, NOT desired security acceptance criteria.
// Run only in the offline lab; all identities, provider calls and DB writes are synthetic.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const Module = require('node:module')
const { fixture, request } = require('../helpers.cjs')

test('I017-01 unauthenticated profile creation trusts supplied identity; role stays false', async () => {
  const f = fixture({ user: null, token: null })
  let written
  f.prisma.usuario.create = async ({ data }) => { written = data; return { id: 90, ...data } }
  const body = { email: 'fixture@example.invalid', supabaseId: 'unverified-synthetic-id', nombre: 'Fixture', apellido: 'Synthetic', isAdmin: true }
  const response = await f.load('app/api/usuarios/route.ts').POST(request('/api/usuarios', 'POST', body))
  assert.equal(response.status, 201)
  assert.equal(written.supabaseId, body.supabaseId)
  assert.equal(written.email, body.email)
  assert.equal(written.isAdmin, false)
  f.prisma.usuario.findUnique = async () => ({ id: 90 })
  assert.equal((await f.load('app/api/usuarios/route.ts').POST(request('/api/usuarios', 'POST', body))).status, 409)
})

test('I017-02 origin and text/plain are not rejected when a valid guest cookie is supplied', async () => {
  const f = fixture()
  f.prisma.producto.findUnique = async () => ({ id: 1, estado: 'disponible' })
  let written
  f.prisma.carritoItem.create = async ({ data }) => {
    written = data
    return { ...data, producto: { compradorInfo: null, reservadoPorUsuarioId: null, reservadoPorSessionId: null } }
  }
  const req = new Request('https://shop.example.invalid/api/carrito', {
    method: 'POST', headers: { Origin: 'https://other.example.invalid', 'Content-Type': 'text/plain', 'Sec-Fetch-Site': 'same-site' },
    body: JSON.stringify({ productoId: 1, cantidad: 1 }),
  })
  assert.equal((await f.load('app/api/carrito/route.ts').POST(req)).status, 201)
  assert.equal(written.sessionId, f.sessionId)
})

test('I017-03 production guest capability retains secure HttpOnly host-only Lax protections', async () => {
  const previous = process.env.NODE_ENV
  try {
    process.env.NODE_ENV = 'production'
    const f = fixture({ token: null })
    const response = await f.load('app/api/sesion/route.ts').POST()
    const cookie = f.cookieWrites[0]
    assert.equal(cookie.name, '__Host-fimu_guest')
    assert.deepEqual(cookie.options, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 2592000 })
    assert.match(cookie.value, /^[a-f0-9]{64}$/)
    assert.notEqual((await response.json()).sessionId, cookie.value)
  } finally { if (previous === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = previous }
})

test('I017-04 repeat reservation with no new product extends the existing reservation twice', async () => {
  const f = fixture()
  const policy = f.load('lib/reserva-policy.ts').initialPolicy
  let p = { id: 1, estado: 'reservado', reservaPolitica: { ...policy, pausaAutomaticaHabilitada: false },
    reservaExpiraEn: new Date(Date.now() + 60000), reservaPausada: false, reservaVersion: 1,
    reservadoPorUsuarioId: null, reservadoPorSessionId: f.sessionId, updatedAt: new Date(), compradorInfo: null }
  const initialExpiry = p.reservaExpiraEn.getTime()
  f.prisma.carritoItem.findMany = async () => [{ productoId: 1 }]
  f.prisma.producto.findMany = async () => [p]
  f.prisma.producto.updateMany = async ({ data }) => { p = { ...p, ...data, reservaVersion: p.reservaVersion + 1 }; return { count: 1 } }
  const route = f.load('app/api/ventas/reservar/route.ts')
  for (let i = 0; i < 2; i++) {
    const response = await route.POST(request('/api/ventas/reservar', 'POST', { productosIds: [1] }))
    assert.equal(response.status, 200)
    const body = await response.json()
    assert.equal(body.productosNuevos, 0)
    assert.equal(body.productosExtendidos, 1)
  }
  assert.equal(p.reservaVersion, 3)
  assert.ok(p.reservaExpiraEn.getTime() > initialExpiry + 20 * 60000)
})

test('I017-05 notification endpoint respects opt-out and only sends when explicitly enabled', async () => {
  const originalLoad = Module._load
  const keys = ['TWILIO_ACCOUNT_SID', 'TWILIO_AUTH_TOKEN', 'TWILIO_WHATSAPP_NUMBER', 'NEXT_PUBLIC_ADMIN_WHATSAPP', 'RESERVA_WHATSAPP_ENABLED']
  const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]))
  let sends = 0
  try {
    for (const key of keys) process.env[key] = 'synthetic-only'
    process.env.RESERVA_WHATSAPP_ENABLED = 'false'
    Module._load = function (name, ...args) {
      if (name === 'twilio') return { default: () => ({ messages: { create: async () => { sends++; return {} } } }) }
      return originalLoad.call(this, name, ...args)
    }
    const f = fixture({ user: { id: 'synthetic-admin' }, admin: true })
    const route = f.load('app/api/notificaciones/whatsapp/route.ts')
    const body = { clienteNombre: 'Synthetic', productos: [{ nombre: 'Fixture', precio: 1 }], total: 1 }
    for (let i = 0; i < 2; i++) assert.equal((await route.POST(request('/api/notificaciones/whatsapp', 'POST', body))).status, 503)
    assert.equal(sends, 0)
    process.env.RESERVA_WHATSAPP_ENABLED = 'true'
    assert.equal((await route.POST(request('/api/notificaciones/whatsapp', 'POST', body))).status, 200)
    assert.equal(sends, 1)
    const denied = fixture({ user: null, token: null })
    assert.equal((await denied.load('app/api/notificaciones/whatsapp/route.ts').POST(request('/api/notificaciones/whatsapp', 'POST', body))).status, 401)
    assert.equal(sends, 1)
  } finally {
    Module._load = originalLoad
    for (const key of keys) { if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key] }
  }
})

test('I017-06 image metadata exceeds widget selection limit and arbitrary HTTPS host reaches DB boundary', async () => {
  const f = fixture({ user: { id: 'synthetic-admin' }, admin: true })
  let written
  f.prisma.producto.create = async ({ data }) => { written = data; return { id: 1 } }
  const images = Array.from({ length: 11 }, (_, orden) => ({ url: `https://other.example.invalid/${orden}.png`, orden }))
  const response = await f.load('app/api/productos/route.ts').POST(request('/api/productos', 'POST', { nombre: 'Fixture', precio: 1, imagenes: images }))
  assert.equal(response.status, 201)
  assert.equal(written.imagenes.create.length, 11)
  assert.equal(written.imagenes.create[0].url, images[0].url)
})

test('I017-07 public legacy listing exposes synthetic internal error details', async () => {
  const f = fixture({ token: null })
  const marker = 'SYNTHETIC_INTERNAL_ERROR_I017'
  f.prisma.producto.findMany = async () => { throw new Error(marker) }
  const oldLog = console.log, oldError = console.error
  try {
    console.log = () => {}; console.error = () => {}
    const response = await f.load('app/api/productos/route.ts').GET()
    assert.equal(response.status, 500)
    assert.equal((await response.json()).details, marker)
  } finally { console.log = oldLog; console.error = oldError }
})

test('I017-08 administrative GET performs expiry; a guest remains denied', async () => {
  const f = fixture({ user: { id: 'synthetic-admin' }, admin: true })
  const policy = f.load('lib/reserva-policy.ts').initialPolicy
  f.prisma.producto.findMany = async () => [{ id: 1, estado: 'reservado', reservaPolitica: policy,
    reservaPausada: false, reservaExpiraEn: new Date(0), reservaVersion: 1, updatedAt: new Date(0) }]
  f.prisma.producto.updateMany = async () => ({ count: 1 })
  const response = await f.load('app/api/ventas/cancelar/route.ts').GET()
  assert.equal(response.status, 200)
  assert.equal((await response.json()).liberadas, 1)
  assert.equal(f.calls.filter(x => x.model === 'carritoItem' && x.method === 'deleteMany').length, 1)
  const guest = fixture({ token: null })
  assert.equal((await guest.load('app/api/ventas/cancelar/route.ts').GET()).status, 401)
})
