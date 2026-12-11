/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')

const origin = 'http://127.0.0.1:3102'
const authOrigin = 'http://127.0.0.1:9'
const product = id => ({ id, nombre: id === 91001 ? 'Fixture A' : 'Fixture B', descripcion: 'Synthetic', precio: id === 91001 ? 100 : 200, stock: 1, estado: 'disponible', imagenUrl: id === 91001 ? '/file.svg' : '/globe.svg', imagenes: id === 91001 ? [{ id: 1, url: '/file.svg', orden: 1 }, { id: 2, url: '/window.svg', orden: 2 }] : [] })
const policy = { duracionMinutos: 30, pausaAutomaticaHabilitada: true, pausaDesdeMinuto: 1380, pausaHastaMinuto: 600, zonaHoraria: 'America/Argentina/Buenos_Aires', revision: 1, algoritmo: 2 }
const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))

async function setup(page, { authenticated = false, admin = true, delayProductA = 0, delayCart = 0, initialConfigError = false, delayConfig = 0 } = {}) {
  const state = { counts: {}, errors: [], items: [{ id: 92001, productoId: 91001, cantidad: 1, producto: product(91001) }], config: { ...policy }, postedCart: null, configFailure: initialConfigError, cartFailure: false, delayProductB: 0 }
  page.on('pageerror', error => state.errors.push(error.message))
  await page.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url())
    if (url.origin === authOrigin) return route.fulfill({ status: authenticated ? 200 : 401, json: authenticated ? user : { message: 'Synthetic missing session' } })
    if (url.origin !== origin) return route.abort()
    if (!url.pathname.startsWith('/api/')) return route.continue()
    const key = `${request.method()} ${url.pathname}`
    state.counts[key] = (state.counts[key] || 0) + 1
    const count = state.counts[key]
    if (url.pathname === '/api/sesion') return route.continue()
    if (url.pathname === '/api/usuarios') return route.fulfill({ json: { id: 7, isAdmin: admin, nombre: 'Synthetic', apellido: 'Fixture' } })
    if (url.pathname === '/api/productos') return route.fulfill({ json: [product(91001), product(91002)] })
    if (url.pathname === '/api/ventas/cancelar') return route.fulfill({ json: { liberadas: 0 } })
    if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: state.items.length } })
    if (url.pathname === '/api/carrito/migrar') return route.fulfill({ json: { migrados: 1 } })
    if (url.pathname === '/api/carrito') {
      if (state.cartFailure && request.method() === 'GET') return route.abort('failed')
      if (request.method() === 'POST') {
        state.postedCart = request.postDataJSON()
        state.items = [{ id: 92001, productoId: state.postedCart.productoId, cantidad: 1, producto: product(state.postedCart.productoId) }]
        return route.fulfill({ status: 201, json: state.items[0] })
      }
      const response = [...state.items]
      if (delayCart && count === 1) await pause(delayCart)
      return route.fulfill({ json: response })
    }
    if (url.pathname === '/api/carrito/92001') {
      state.items = []
      return route.fulfill({ json: { success: true } })
    }
    if (url.pathname.startsWith('/api/productos/')) {
      const id = Number(url.pathname.split('/').pop())
      if (id === 91001 && delayProductA) await pause(delayProductA)
      if (id === 91002 && state.delayProductB) await pause(state.delayProductB)
      return route.fulfill({ json: product(id) })
    }
    if (url.pathname === '/api/configuracion/reservas') {
      if (request.method() === 'PUT') {
        state.config = request.postDataJSON()
        return route.fulfill({ json: state.config })
      }
      if (delayConfig) await pause(delayConfig)
      if (state.configFailure) return route.fulfill({ status: 500, json: { error: 'Synthetic unavailable' } })
      return route.fulfill({ json: state.config })
    }
    if (url.pathname === '/api/configuracion/reservas/publico') return route.fulfill({ json: policy })
    return route.abort()
  })
  await page.goto('/sec011-test')
  await expect(page.getByRole('button', { name: 'Test modal', exact: true })).toBeVisible()
  if (authenticated) {
    // Seed the SSR client's cookie AFTER navigation; no fake auth reaches the server.
    const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')
    const expires = Math.floor(Date.now() / 1000) + 3600
    const token = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp: expires, aud: 'authenticated' })}.synthetic`
    const cookie = 'base64-' + encode({ access_token: token, refresh_token: 'synthetic-refresh', token_type: 'bearer', expires_in: 3600, expires_at: expires, user })
    await page.evaluate(cookie => { document.cookie = `sb-127-auth-token=${cookie}; path=/; SameSite=Lax` }, cookie)
  }
  return state
}

test('modal switches products without stale detail/cart responses or gallery state', async ({ page }) => {
  const state = await setup(page, { delayProductA: 1000, delayCart: 1000 })
  await page.getByRole('button', { name: 'Test modal', exact: true }).click()
  await page.getByRole('button', { name: 'Ir a imagen 2', exact: true }).click()
  await expect(page.getByRole('img', { name: 'Fixture A', exact: true })).toHaveAttribute('src', '/window.svg')
  await page.getByRole('button', { name: 'Product B', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Fixture B', exact: true })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Fixture B', exact: true })).toHaveAttribute('src', '/globe.svg')
  await pause(1200) // Deliberately allow the old, intercepted responses to resolve.
  await expect(page.getByRole('heading', { name: 'Fixture B', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Agregar al Carrito' })).toBeEnabled()
  state.delayProductB = 700
  await page.getByRole('button', { name: 'Update B prop' }).click()
  await expect(page.getByRole('heading', { name: 'Fixture B updated' })).toBeVisible()
  expect(state.errors).toEqual([])
})

test('modal polling is stable across parent renders and stops while closed/unmounted', async ({ page }) => {
  const state = await setup(page)
  await page.clock.install()
  await page.getByRole('button', { name: 'Test modal', exact: true }).click()
  await expect.poll(() => state.counts['GET /api/productos/91001']).toBeGreaterThan(0)
  const baseline = state.counts['GET /api/productos/91001']
  await page.getByRole('button', { name: 'Parent render' }).click()
  await page.clock.fastForward(10000)
  await expect.poll(() => state.counts['GET /api/productos/91001']).toBe(baseline + 1)
  await page.getByRole('button', { name: 'Toggle modal' }).click()
  await page.clock.fastForward(30000)
  expect(state.counts['GET /api/productos/91001']).toBe(baseline + 1)
  await page.getByRole('button', { name: 'Toggle modal' }).click()
  await expect.poll(() => state.counts['GET /api/productos/91001']).toBe(baseline + 2)
  await page.getByRole('button', { name: 'Test none', exact: true }).click()
  await page.clock.fastForward(30000)
  expect(state.counts['GET /api/productos/91001']).toBe(baseline + 2)
  expect(state.errors).toEqual([])
})

test('guest adds from modal, reads cart and removes an item without login', async ({ page }) => {
  const state = await setup(page)
  state.items = []
  await page.getByRole('button', { name: 'Test modal', exact: true }).click()
  await page.getByRole('button', { name: 'Agregar al Carrito' }).click()
  await expect.poll(() => state.postedCart?.productoId).toBe(91001)
  expect(state.postedCart.usuarioId).toBeUndefined()
  expect(state.postedCart.sessionId).toBeTruthy()
  await page.getByRole('button', { name: 'Test cart', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Fixture A', exact: true })).toBeVisible()
  const count = state.counts['GET /api/carrito']
  await page.getByRole('button', { name: 'Parent render' }).click()
  await expect(page.getByRole('heading', { name: 'Mi Carrito' })).toBeVisible()
  expect(state.counts['GET /api/carrito']).toBe(count)
  await page.getByRole('button', { name: 'Eliminar', exact: false }).click()
  await page.getByRole('button', { name: 'Confirmar', exact: true }).click()
  await expect(page.getByText('Tu carrito está vacío')).toBeVisible()
  expect(state.counts['POST /api/carrito/migrar'] || 0).toBe(0)
  expect(state.errors).toEqual([])
})

test('authenticated cart migration does not repeat after state updates', async ({ page }) => {
  const state = await setup(page, { authenticated: true })
  await page.getByRole('button', { name: 'Test cart', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Fixture A', exact: true })).toBeVisible()
  await expect.poll(() => state.counts['POST /api/carrito/migrar']).toBe(1)
  await page.getByRole('button', { name: 'Parent render' }).click()
  await pause(300)
  expect(state.counts['POST /api/carrito/migrar']).toBe(1)
  expect(state.errors).toEqual([])
})

test('admin loads after role verification, keeps one polling interval and cleans it up', async ({ page }) => {
  const state = await setup(page, { authenticated: true })
  await page.clock.install()
  await page.getByRole('button', { name: 'Test sales', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Gestión de Ventas', exact: false })).toBeVisible()
  await expect.poll(() => state.counts['GET /api/productos']).toBe(2)
  expect(state.counts['GET /api/ventas/cancelar']).toBe(1)
  await page.getByRole('button', { name: 'Parent render' }).click()
  await page.clock.fastForward(10000)
  await expect.poll(() => state.counts['GET /api/productos']).toBe(3)
  expect(state.counts['GET /api/ventas/cancelar']).toBe(1)
  await page.getByRole('button', { name: 'Test none', exact: true }).click()
  await page.clock.fastForward(30000)
  expect(state.counts['GET /api/productos']).toBe(3)
  expect(state.errors).toEqual([])
})

test('non-admin cannot initiate sales data loading or cleanup', async ({ page }) => {
  const state = await setup(page, { authenticated: true, admin: false })
  await page.getByRole('button', { name: 'Test sales', exact: true }).click()
  await expect.poll(() => state.counts['GET /api/usuarios']).toBeGreaterThan(0)
  await pause(300)
  expect(state.counts['GET /api/productos'] || 0).toBe(0)
  expect(state.counts['GET /api/ventas/cancelar'] || 0).toBe(0)
  expect(state.errors).toEqual([])
})

test('reservation settings load once, discard edits and save only on submit', async ({ page }) => {
  const state = await setup(page, { delayConfig: 300 })
  await page.getByRole('button', { name: 'Test config', exact: true }).click()
  await expect(page.getByText('Cargando configuración…')).toBeVisible()
  await expect(page.getByLabel('Duración', { exact: true })).toHaveValue('30')
  const initialRequests = state.counts['GET /api/configuracion/reservas']
  await page.getByRole('button', { name: 'Parent render' }).click()
  expect(state.counts['GET /api/configuracion/reservas']).toBe(initialRequests)
  await page.getByLabel('Duración', { exact: true }).fill('60')
  await page.getByRole('button', { name: 'Descartar cambios' }).click()
  await expect(page.getByLabel('Duración', { exact: true })).toHaveValue('30')
  expect(state.counts['PUT /api/configuracion/reservas'] || 0).toBe(0)
  await page.getByLabel('Duración', { exact: true }).fill('60')
  await page.getByRole('button', { name: 'Guardar reservas y horarios' }).click()
  await expect(page.getByText('Configuración guardada.', { exact: false })).toBeVisible()
  expect(state.config.duracionMinutos).toBe(60)
  expect(state.counts['PUT /api/configuracion/reservas']).toBe(1)
  expect(state.errors).toEqual([])
})

test('reservation settings recover from initial failure through explicit reload', async ({ page }) => {
  const state = await setup(page, { initialConfigError: true })
  await page.getByRole('button', { name: 'Test config', exact: true }).click()
  await expect(page.getByRole('alert').filter({ hasText: 'Synthetic unavailable' })).toBeVisible()
  const initialRequests = state.counts['GET /api/configuracion/reservas']
  state.configFailure = false
  await page.getByRole('button', { name: 'Recargar valores vigentes' }).click()
  await expect(page.getByLabel('Duración', { exact: true })).toHaveValue('30')
  expect(state.counts['GET /api/configuracion/reservas']).toBe(initialRequests + 1)
  expect(state.errors).toEqual([])
})

test('cart read failure settles loading and the next poll recovers without a request loop', async ({ page }) => {
  const state = await setup(page)
  state.cartFailure = true
  await page.clock.install()
  await page.getByRole('button', { name: 'Test cart', exact: true }).click()
  await expect(page.getByText('Tu carrito está vacío')).toBeVisible()
  const initialRequests = state.counts['GET /api/carrito']
  await page.getByRole('button', { name: 'Parent render' }).click()
  expect(state.counts['GET /api/carrito']).toBe(initialRequests)
  state.cartFailure = false
  await page.clock.fastForward(10000)
  await expect(page.getByRole('heading', { name: 'Fixture A', exact: true })).toBeVisible()
  expect(state.counts['GET /api/carrito']).toBe(initialRequests + 1)
  await page.getByRole('button', { name: 'Test none', exact: true }).click()
  await page.clock.fastForward(30000)
  expect(state.counts['GET /api/carrito']).toBe(initialRequests + 1)
  expect(state.errors).toEqual([])
})

test('unmounting reservation settings cancels the old load before a fresh mount', async ({ page }) => {
  const state = await setup(page, { delayConfig: 400 })
  await page.getByRole('button', { name: 'Test config', exact: true }).click()
  await expect(page.getByText('Cargando configuración…')).toBeVisible()
  await page.getByRole('button', { name: 'Test none', exact: true }).click()
  await pause(500)
  await expect(page.getByRole('heading', { name: 'Reservas y horarios' })).toHaveCount(0)
  const requestsAfterUnmount = state.counts['GET /api/configuracion/reservas']
  await page.getByRole('button', { name: 'Parent render' }).click()
  expect(state.counts['GET /api/configuracion/reservas']).toBe(requestsAfterUnmount)
  state.config = { ...policy, duracionMinutos: 60 }
  await page.getByRole('button', { name: 'Test config', exact: true }).click()
  await expect(page.getByLabel('Duración', { exact: true })).toHaveValue('60')
  expect(state.errors).toEqual([])
})
