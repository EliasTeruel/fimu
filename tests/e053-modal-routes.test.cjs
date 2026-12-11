/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const { createContext, runInContext } = require('node:vm')
const { createHash, randomBytes } = require('node:crypto')
const ts = require('typescript')
const ROOT = resolve(__dirname, '..')
const NOW = Date.parse('2026-11-30T12:00:00Z')
const policy = { duracionMinutos: 30, pausaAutomaticaHabilitada: false,
  pausaDesdeMinuto: 0, pausaHastaMinuto: 1, zonaHoraria: 'UTC', revision: 1, algoritmo: 2 }
const product = changes => ({ id: 1, estado: 'reservado', precio: 10, stock: 1,
  reservaPolitica: policy, reservaExpiraEn: new Date(NOW + 60000), reservaPausada: false,
  reservaSaldoMs: null, compradorInfo: 'PRIVATE', reservadoPorSessionId: 'PRIVATE',
  reservadoPorUsuarioId: 99, imagenes: ['PRIVATE'], ...changes })
const json = value => JSON.parse(JSON.stringify(value))

function fixture({ user = null, guest = true, admin = false, authError = null,
  row = product(), member = true, failDatabase = false } = {}) {
  const calls = [], denied = []
  class Clock extends Date { static now() { return NOW } }
  const context = createContext({ Date: Clock, Intl, URL, process: { env: { NODE_ENV: 'test' } } })
  const cache = new Map()
  const next = { NextResponse: { json: (body, options) => Response.json(body, options) } }
  const prisma = {
    usuario: { findUnique: async () => ({ id: 7, isAdmin: admin }) },
    producto: { findUnique: async args => {
      calls.push({ model: 'producto', args: json(args) })
      if (failDatabase) throw new Error('PRIVATE database failure')
      return row
    } },
    carritoItem: { findFirst: async args => {
      calls.push({ model: 'carritoItem', args: json(args) })
      if (failDatabase) throw new Error('PRIVATE database failure')
      return member ? { id: 42 } : null
    } },
  }
  const mocks = {
    'next/server': next, '@/lib/prisma': { prisma },
    'node:crypto': { createHash, randomBytes },
    'next/headers': { cookies: async () => ({ get: () => guest ? { value: 'a'.repeat(64) } : undefined }) },
    '@/lib/supabase/server': { createClient: async () => ({ auth: {
      getUser: async () => ({ data: { user }, error: authError }),
    } }) },
  }
  const allowed = {
    '@/lib/api-identity': 'lib/api-identity.ts', '@/lib/reserva-policy': 'lib/reserva-policy.ts',
    '@js-temporal/polyfill': 'node_modules/@js-temporal/polyfill/dist/index.cjs',
    jsbi: 'node_modules/jsbi/dist/jsbi-cjs.js',
  }
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports
    const mod = { exports: {} }
    cache.set(file, mod)
    const source = readFileSync(resolve(ROOT, file), 'utf8')
    const code = file.endsWith('.ts') ? ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText : source
    const requireClosed = name => {
      if (Object.hasOwn(mocks, name)) return mocks[name]
      if (Object.hasOwn(allowed, name)) return load(allowed[name])
      denied.push(name)
      throw new Error('Unreviewed import: ' + name)
    }
    runInContext(`(function(require,module,exports){${code}\n})`, context, { timeout: 1000 })(requireClosed, mod, mod.exports)
    return mod.exports
  }
  return {
    calls,
    async get(kind, id = '1', query = '') {
      const file = kind === 'public' ? 'app/api/productos/[id]/disponibilidad/route.ts' : 'app/api/carrito/estado/[id]/route.ts'
      const response = await load(file).GET(new Request(`http://fixture.invalid/${query}`), { params: Promise.resolve({ id }) })
      assert.deepEqual(denied, [], 'a caught unexpected import is still a test failure')
      return { response, body: await response.json() }
    },
  }
}

test('availability projection is identical for guests/admin and excludes images and owners', async () => {
  const guest = fixture()
  const a = await guest.get('public')
  const b = await fixture({ user: { id: 'admin' }, admin: true }).get('public')
  assert.equal(a.response.status, 200)
  assert.deepEqual(a.body, b.body)
  assert.deepEqual(Object.keys(a.body).sort(), ['id', 'estado', 'precio', 'stock', 'reservaTiempo'].sort())
  assert.equal(a.body.reservaTiempo.serverNow, new Date(NOW).toISOString())
  assert.equal(a.body.reservaTiempo.remainingMs, 60000)
  assert.equal(JSON.stringify(a.body).includes('PRIVATE'), false)
  assert.deepEqual(Object.keys(guest.calls[0].args.select).sort(),
    ['id', 'estado', 'precio', 'stock', 'reservaPolitica', 'reservaExpiraEn', 'reservaPausada', 'reservaSaldoMs'].sort())
  assert.equal(a.response.headers.get('cache-control'), 'no-store')
})

for (const [changes, state, pause] of [
  [{ estado: 'disponible' }, 'disponible', undefined],
  [{ estado: 'vendido' }, 'vendido', undefined],
  [{ reservaPausada: true, reservaSaldoMs: 30000 }, 'reservado', 'manual'],
  [{ reservaPolitica: null }, 'reservado', 'revision'],
  [{ reservaExpiraEn: new Date(NOW - 1000) }, 'reservado', null],
  [{ reservaPolitica: { ...policy, pausaAutomaticaHabilitada: true, pausaDesdeMinuto: 660, pausaHastaMinuto: 780 },
    reservaExpiraEn: new Date(NOW + 7200000) }, 'reservado', 'automatica'],
]) test(`reservation state ${state}, pause ${pause} is preserved`, async () => {
  const { body } = await fixture({ row: product(changes) }).get('public')
  assert.equal(body.estado, state)
  if (pause === undefined) assert.equal(body.reservaTiempo, null)
  else assert.equal(body.reservaTiempo.pause, pause)
  if (changes.reservaExpiraEn?.getTime() < NOW) assert.equal(body.reservaTiempo.remainingMs, 0)
})

for (const kind of ['public', 'private']) {
  for (const id of ['0', '-1', '1e2', '1.5', '1x', '2147483648', '']) {
    test(`${kind} rejects invalid ID ${JSON.stringify(id)} before querying DB`, async () => {
      const f = fixture()
      const { response } = await f.get(kind, id)
      assert.equal(response.status, 400)
      assert.match(response.headers.get('cache-control'), /no-store/)
      assert.equal(f.calls.length, 0)
    })
  }
  test(`${kind} database failure returns generic uncached error`, async () => {
    const { response, body } = await fixture({ failDatabase: true }).get(kind)
    assert.equal(response.status, 500)
    assert.match(response.headers.get('cache-control'), /no-store/)
    assert.equal(JSON.stringify(body).includes('PRIVATE'), false)
  })
}

test('missing public product returns uncached 404', async () => {
  const { response } = await fixture({ row: null }).get('public')
  assert.equal(response.status, 404)
  assert.equal(response.headers.get('cache-control'), 'no-store')
})

for (const user of [null, { id: 'user' }]) test(`private membership uses verified ${user ? 'user' : 'guest'} only`, async () => {
  const f = fixture({ user })
  const { response, body } = await f.get('private', '1', '?usuarioId=999&sessionId=other&scope=all')
  assert.equal(response.status, 200)
  assert.deepEqual(body, { enCarrito: true })
  const expectedOwner = user ? { usuarioId: 7 } : { usuarioId: null, sessionId: createHash('sha256').update('a'.repeat(64)).digest('hex') }
  assert.deepEqual(f.calls[0].args, { where: { productoId: 1, ...expectedOwner }, select: { id: true } })
  assert.equal(response.headers.get('cache-control'), 'private, no-store')
})

test('removed cart item is returned as false', async () => {
  const { body } = await fixture({ member: false }).get('private')
  assert.deepEqual(body, { enCarrito: false })
})

for (const options of [{ guest: false }, { authError: { name: 'InvalidSession' } }]) {
  test(`private membership rejects missing/invalid identity ${JSON.stringify(options)}`, async () => {
    const f = fixture(options)
    const { response } = await f.get('private')
    assert.equal(response.status, 401)
    assert.equal(response.headers.get('cache-control'), 'private, no-store')
    assert.equal(f.calls.length, 0)
  })
}
