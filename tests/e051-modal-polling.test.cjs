/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

// Exercise the actual effect without importing the app, Prisma, Auth or .env.
// Timers, visibility and fetch are controlled entirely in memory.
const source = fs.readFileSync(path.join(__dirname, '../app/components/ProductoModal.tsx'), 'utf8')
const start = source.indexOf('  useEffect(() => {', source.indexOf('export default function ProductoModal'))
const endMarker = '  }, [initialProduct, isOpen])'
const end = source.indexOf(endMarker, start)
assert.ok(start >= 0 && end > start, 'modal polling effect must exist')
const effect = ts.transpileModule(source.slice(start, end + endMarker.length), {
  compilerOptions: { target: ts.ScriptTarget.ES2020 },
}).outputText
// Drain the complete promise chain, including promises crossing VM contexts.
const flush = () => new Promise(resolve => setImmediate(resolve))

function fixture({ hidden = false, open = true, id = 1, cart = async () => ({ ok: true, json: async () => ({ enCarrito: false }) }) } = {}) {
  const requests = [], values = [], cartValues = [], cartRequests = [], timers = new Map(), listeners = new Set()
  let sessionCalls = 0
  let cleanup, nextTimer = 0
  const document = {
    hidden,
    addEventListener(name, listener) { assert.equal(name, 'visibilitychange'); listeners.add(listener) },
    removeEventListener(name, listener) { assert.equal(name, 'visibilitychange'); listeners.delete(listener) },
  }
  vm.runInNewContext(effect, {
    isOpen: open, initialProduct: { id }, document, AbortController,
    useEffect: callback => { cleanup = callback() },
    setProducto: value => values.push(typeof value === 'function' ? value(values.at(-1) || { id }) : value),
    setYaEnCarrito: value => cartValues.push(value),
    getSessionId: async () => { sessionCalls++; return 'synthetic' },
    window: {
      setTimeout(callback, delay) { assert.equal(delay, 10000); timers.set(++nextTimer, callback); return nextTimer },
      clearTimeout(timer) { timers.delete(timer) },
    },
    fetch: (url, options) => {
      if (url.startsWith('/api/carrito/estado/')) {
        cartRequests.push({ url, options })
        return cart()
      }
      return new Promise((resolve, reject) => {
      requests.push({ url, options, resolve, reject })
      })
    },
  }, { timeout: 1000 })
  return {
    requests, values, cartValues, cartRequests, timers, listeners,
    sessionCalls: () => sessionCalls,
    close: () => cleanup?.(),
    visibility(value) { document.hidden = value; for (const listener of listeners) listener() },
    tick() {
      const pending = [...timers.values()]
      timers.clear()
      for (const callback of pending) callback()
    },
    async reply(index = requests.length - 1, data = { id }, ok = true) {
      requests[index].resolve({ ok, json: async () => data })
      await flush()
    },
  }
}

test('closed or initially hidden modal makes no request; visible modal refreshes immediately', () => {
  const closed = fixture({ open: false })
  assert.equal(closed.requests.length, 0)
  assert.equal(closed.listeners.size, 0)
  const f = fixture({ hidden: true })
  assert.equal(f.requests.length, 0)
  f.visibility(false)
  assert.equal(f.requests.length, 1)
  assert.equal(f.requests[0].url, '/api/productos/1')
  assert.equal(f.requests[0].options.cache, 'no-store')
  f.close()
})

test('slow request cannot overlap; next request waits ten seconds after completion', async () => {
  const f = fixture()
  f.tick(); f.tick()
  assert.equal(f.requests.length, 1)
  assert.equal(f.timers.size, 0)
  await f.reply()
  assert.equal(f.values.length, 1)
  assert.equal(f.timers.size, 1)
  f.tick()
  assert.equal(f.requests.length, 2)
  assert.equal(f.timers.size, 0)
  f.close()
})

test('hiding clears timer; returning refreshes immediately without a second timer', async () => {
  const f = fixture()
  await f.reply()
  f.visibility(true)
  assert.equal(f.timers.size, 0)
  f.tick()
  assert.equal(f.requests.length, 1)
  f.visibility(false)
  assert.equal(f.requests.length, 2)
  assert.equal(f.timers.size, 0)
  f.close()
})

test('hide/return during fetch waits for abort settlement and ignores a late success', async () => {
  const f = fixture()
  f.visibility(true)
  assert.equal(f.requests[0].options.signal.aborted, true)
  f.visibility(false)
  f.visibility(false)
  assert.equal(f.requests.length, 1)
  await f.reply(0, { id: 1, estado: 'stale' })
  assert.equal(f.values.length, 0)
  assert.equal(f.requests.length, 2)
  await f.reply(1, { id: 1, estado: 'fresh' })
  assert.equal(f.values[0].estado, 'fresh')
  assert.equal(f.timers.size, 1)
  f.close()
})

test('remaining hidden after abort never restarts polling', async () => {
  const f = fixture()
  f.visibility(true); f.visibility(false); f.visibility(true)
  f.requests[0].reject(new Error('aborted'))
  await flush()
  assert.equal(f.requests.length, 1)
  assert.equal(f.timers.size, 0)
  f.visibility(false)
  assert.equal(f.requests.length, 2)
  f.close()
})

for (const failure of ['network', 'http', 'json']) {
  test(`${failure} failure preserves detail and retries after the normal delay`, async () => {
    const f = fixture()
    await f.reply(0, { id: 1, estado: 'available' })
    f.tick()
    if (failure === 'network') f.requests[1].reject(new Error('offline'))
    if (failure === 'http') f.requests[1].resolve({ ok: false })
    if (failure === 'json') f.requests[1].resolve({ ok: true, json: async () => { throw new Error('invalid') } })
    await flush()
    assert.equal(f.values.length, 1)
    assert.equal(f.timers.size, 1)
    assert.equal(f.requests.length, 2)
    f.tick()
    assert.equal(f.requests.length, 3)
    f.close()
  })
}

test('closing removes listener, aborts fetch and ignores late body completion', async () => {
  const f = fixture()
  let resolveBody
  f.requests[0].resolve({ ok: true, json: () => new Promise(resolve => { resolveBody = resolve }) })
  await flush()
  f.close()
  assert.equal(f.requests[0].options.signal.aborted, true)
  assert.equal(f.listeners.size, 0)
  resolveBody({ id: 1 })
  await flush()
  assert.equal(f.values.length, 0)
  assert.equal(f.timers.size, 0)
})

test('effect replacement cancels old product; reopening starts a fresh request', async () => {
  const old = fixture({ id: 1 })
  old.close()
  const current = fixture({ id: 2 })
  await old.reply()
  assert.equal(old.values.length, 0)
  assert.equal(old.timers.size, 0)
  assert.equal(current.requests[0].url, '/api/productos/2')
  await current.reply()
  current.close()
  assert.equal(current.timers.size, 0)
  const reopened = fixture({ id: 2 })
  assert.equal(reopened.requests.length, 1)
  reopened.close()
})

test('only initial refresh loads images; availability merges preserve gallery and refresh cart membership', async () => {
  let inCart = true
  const f = fixture({ cart: async () => ({ ok: true, json: async () => ({ enCarrito: inCart }) }) })
  const images = [{ id: 10, url: '/photo.svg' }]
  await f.reply(0, { id: 1, nombre: 'Prenda', imagenes: images, estado: 'reservado' })
  assert.equal(f.cartValues.at(-1), true)
  inCart = false
  f.tick()
  assert.equal(f.requests[1].url, '/api/productos/1/disponibilidad')
  await f.reply(1, { id: 1, estado: 'disponible', precio: 10, stock: 1, reservaTiempo: null })
  assert.equal(f.values.at(-1).imagenes, images)
  assert.equal(f.values.at(-1).nombre, 'Prenda')
  assert.equal(f.values.at(-1).estado, 'disponible')
  assert.equal(f.cartValues.at(-1), false)
  assert.equal(f.sessionCalls(), 1)
  assert.equal(f.cartRequests.length, 2)
  f.close()
})

test('slow private lookup is part of the same cycle and blocks overlapping refreshes', async () => {
  let resolveCart
  const f = fixture({ cart: () => new Promise(resolve => { resolveCart = resolve }) })
  await f.reply()
  assert.equal(f.timers.size, 0)
  f.tick()
  assert.equal(f.requests.length, 1)
  f.visibility(true)
  assert.equal(f.cartRequests[0].options.signal.aborted, true)
  resolveCart({ ok: true, json: async () => ({ enCarrito: true }) })
  await flush()
  assert.equal(f.cartValues.length, 0)
  assert.equal(f.timers.size, 0)
  f.close()
})

test('private lookup failure preserves public update and schedules another cycle', async () => {
  const f = fixture({ cart: async () => { throw new Error('offline') } })
  await f.reply(0, { id: 1, estado: 'vendido' })
  assert.equal(f.values.at(-1).estado, 'vendido')
  assert.equal(f.timers.size, 1)
  f.close()
})

test('deleted product is disabled; identity denial clears stale membership', async () => {
  const f = fixture({ cart: async () => ({ ok: false, status: 401 }) })
  f.requests[0].resolve({ ok: false, status: 404 })
  await flush()
  assert.equal(f.values.at(-1).estado, 'no-disponible')
  assert.equal(f.cartValues.at(-1), false)
  f.tick()
  await f.reply()
  assert.equal(f.sessionCalls(), 2)
  f.close()
})
