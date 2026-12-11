/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const origin = 'http://127.0.0.1:3102'
const widgetUrl = 'https://upload-widget.cloudinary.com/global/all.js'
const imageUrl = 'https://res.cloudinary.com/sec01-synthetic/image/upload/test.png'
const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
const mockScript = `window.widgets = []; window.cloudinary = { createUploadWidget(options, callback) {
  const widget = { options, callback, opens: 0, closes: 0, destroyed: false,
    open() { this.opens++; }, close() { this.closes++; callback(null, {event:'close'}); },
    destroy() { this.destroyed = true; return Promise.resolve(); } };
  window.widgets.push(widget); return widget;
} };`
async function setup(page, { failScript = false, delayScript = 0 } = {}) {
  const state = { scriptRequests: 0, external: [], errors: [], saves: [], edited: 0 }
  const fixturePng = await require('sharp')({ create: { width: 200, height: 200, channels: 3, background: '#ffffff' } }).png().toBuffer()
  page.on('pageerror', e => state.errors.push(e.message))
  await page.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url())
    if (url.href === widgetUrl) {
      state.scriptRequests++
      if (failScript && state.scriptRequests === 1) return route.abort()
      if (delayScript) await new Promise(resolve => setTimeout(resolve, delayScript))
      return route.fulfill({ contentType: 'application/javascript', body: mockScript })
    }
    if (url.origin === 'http://127.0.0.1:9') return route.fulfill({ json: user })
    if (url.hostname === 'api.cloudinary.com') { state.edited++; return route.fulfill({ json: { secure_url: imageUrl.replace('test.png', 'edited.png') } }) }
    if (url.hostname === 'res.cloudinary.com' || (url.origin === origin && url.pathname === '/_next/image')) return route.fulfill({ contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: fixturePng })
    if (url.origin !== origin) { state.external.push(url.origin); return route.abort() }
    if (!url.pathname.startsWith('/api/')) return route.continue()
    if (url.pathname === '/api/sesion') return route.continue()
    if (url.pathname === '/api/usuarios') return route.fulfill({ json: { id: 7, isAdmin: true } })
    if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: 0 } })
    if (url.pathname === '/api/configuracion/categorias') return route.fulfill({ json: [] })
    if (url.pathname.startsWith('/api/productos')) {
      if (request.method() !== 'GET') { state.saves.push({ method: request.method(), path: url.pathname, body: request.postDataJSON() }); return route.fulfill({ json: { id: 91001 } }) }
      return route.fulfill({ json: [{ id: 91001, nombre: 'Existing fixture', descripcion: 'Synthetic', precio: 100, stock: 1, imagenUrl: null, categoria: 'fimu', imagenes: [{ id: 1, url: imageUrl, orden: 0, esPrincipal: true }] }] })
    }
    return route.abort()
  })
  await page.goto('/sec013-test')
  const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const exp = Math.floor(Date.now() / 1000) + 3600
  const token = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp, aud: 'authenticated' })}.synthetic`
  const cookie = 'base64-' + encode({ access_token: token, refresh_token: 'synthetic', token_type: 'bearer', expires_in: 3600, expires_at: exp, user })
  await page.evaluate(cookie => { document.cookie = `sb-127-auth-token=${cookie}; path=/; SameSite=Lax` }, cookie)
  return state
}
async function emit(page, result, error = null) {
  await page.evaluate(({ result, error }) => window.widgets.at(-1).callback(error, result), { result, error })
}
async function open(page) {
  await page.getByRole('button', { name: 'Test widget', exact: true }).click()
  await page.getByRole('button', { name: 'Open upload', exact: true }).click()
}
test('widget loads once, preserves options and reopens without duplicate instances', async ({ page }) => {
  const state = await setup(page); await open(page)
  const options = await page.evaluate(() => window.widgets[0].options)
  expect(options).toMatchObject({ cloudName: 'sec01-synthetic', uploadPreset: 'sec01-synthetic', multiple: true, maxFiles: 10, maxImageFileSize: 10000000, maxImageWidth: 2000, maxImageHeight: 2000, sources: ['local','url','camera'], clientAllowedFormats: ['jpg','jpeg','png','webp'], cropping: false })
  await page.getByRole('button', { name: 'Parent render' }).click()
  await page.evaluate(() => window.widgets[0].close())
  await page.getByRole('button', { name: 'Open upload', exact: true }).click()
  expect(await page.evaluate(() => window.widgets.map(w => [w.opens,w.closes]))).toEqual([[2,1]])
  await page.getByRole('button', { name: 'Test none', exact: true }).click()
  expect(await page.evaluate(() => window.widgets[0].destroyed)).toBe(true)
  await emit(page, { event: 'success', info: { secure_url: imageUrl } })
  await expect(page.getByTestId('results')).toHaveText('[]')
  await open(page)
  expect(state.scriptRequests).toBe(1)
  expect(await page.evaluate(() => window.widgets.length)).toBe(2)
  expect(state.errors).toEqual([])
})
test('script failure has safe explicit retry', async ({ page }) => {
  const state = await setup(page, { failScript: true })
  await page.getByRole('button', { name: 'Test widget', exact: true }).click()
  await expect(page.getByRole('alert').filter({ hasText: 'No se pudo cargar' })).toBeVisible()
  await page.getByRole('button', { name: 'Reintentar carga' }).click()
  await page.getByRole('button', { name: 'Open upload', exact: true }).click()
  expect(state.scriptRequests).toBe(2); expect(state.errors).toEqual([])
})
test('unmount during script load ignores late completion and remount shares script', async ({ page }) => {
  const state = await setup(page, { delayScript: 700 })
  await page.getByRole('button', { name: 'Test widget', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Open upload', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Test none', exact: true }).click()
  await page.waitForFunction(() => Boolean(window.cloudinary))
  expect(await page.evaluate(() => window.widgets.length)).toBe(0)
  await open(page); expect(state.scriptRequests).toBe(1); expect(state.errors).toEqual([])
})
test('cancellation, upload errors and malformed successes do not add images', async ({ page }) => {
  await setup(page); await open(page)
  for (const result of [{event:'abort'}, {event:'batch-cancelled'}, {event:'close'}, null, {}, {event:'success'}, {event:'success',info:'bad'}, {event:'success',info:{secure_url:123}}, {event:'success',info:{secure_url:'javascript:alert(1)'}}]) await emit(page,result)
  await emit(page, null, { message: 'Synthetic upload error' })
  await expect(page.getByRole('alert').filter({ hasText: 'No se pudo subir' })).toBeVisible()
  await expect(page.getByTestId('results')).toHaveText('[]')
  await emit(page, {event:'success',info:{secure_url:imageUrl}})
  await emit(page, {event:'success',info:{secure_url:imageUrl.replace('test','second')}})
  await expect(page.getByTestId('results')).toHaveText(JSON.stringify([imageUrl,imageUrl.replace('test','second')]))
})
test('admin preserves existing images and saves multiple upload successes in order', async ({ page }) => {
  const state = await setup(page)
  await page.getByRole('button', { name: 'Test admin', exact: true }).click()
  await page.getByRole('button', { name: /Editar/ }).first().click()
  await page.getByRole('button', { name: /Agregar Imágenes/ }).click()
  await page.evaluate(url => { const cb = window.widgets.at(-1).callback; cb(null,{event:'success',info:{secure_url:url+'/a'}}); cb(null,{event:'success',info:{secure_url:url+'/b'}}); }, imageUrl)
  await page.getByRole('button', { name: 'Actualizar', exact: true }).click()
  await expect.poll(() => state.saves.length).toBe(1)
  expect(state.saves[0]).toMatchObject({ method:'PUT', path:'/api/productos/91001', body:{ nombre:'Existing fixture', imagenes:[{url:imageUrl,orden:0,esPrincipal:true},{url:imageUrl+'/a',orden:1,esPrincipal:false},{url:imageUrl+'/b',orden:2,esPrincipal:false}] } })
  expect(state.errors).toEqual([])
})

test('admin creates a product with one upload and keeps cancellation non-destructive', async ({ page }) => {
  const state = await setup(page)
  await page.getByRole('button', { name: 'Test admin', exact: true }).click()
  await page.getByRole('button', { name: 'Agregar Nuevo Producto' }).click()
  await page.locator('form input[type=text]').fill('New fixture')
  await page.locator('form input[type=number]').first().fill('120')
  await page.getByRole('button', { name: /Agregar Imágenes/ }).click()
  await emit(page, { event:'success',info:{secure_url:imageUrl} })
  await emit(page, { event:'batch-cancelled' })
  await page.getByRole('button', { name:'Crear', exact:true }).click()
  await expect.poll(() => state.saves.length).toBe(1)
  expect(state.saves[0]).toMatchObject({method:'POST',path:'/api/productos',body:{nombre:'New fixture',imagenes:[{url:imageUrl,orden:0,esPrincipal:true}]}})
  expect(state.edited).toBe(0); expect(state.errors).toEqual([])
})

test('existing image editor keeps position and persists its mocked direct upload', async ({ page }) => {
  const state = await setup(page)
  await page.getByRole('button', { name:'Test admin', exact:true }).click()
  await page.getByRole('button', { name:/Editar/ }).first().click()
  await page.locator('form').getByRole('button', { name:/Editar/ }).click()
  await expect(page.getByRole('heading', {name:'Editar Imagen'})).toBeVisible()
  await page.locator('.ReactCrop__crop-selection').press('ArrowRight')
  await page.getByRole('button', {name:'Guardar',exact:true}).click()
  await expect.poll(() => state.edited).toBe(1)
  await expect(page.getByRole('heading', {name:'Editar Imagen'})).toHaveCount(0)
  await page.getByRole('button', {name:/Aceptar/}).click()
  await page.getByRole('button', {name:'Actualizar',exact:true}).click()
  await expect.poll(() => state.saves.length).toBe(1)
  expect(state.saves[0].body.imagenes).toEqual([{id:1,url:imageUrl.replace('test.png','edited.png'),orden:0,esPrincipal:true}])
  expect(state.errors).toEqual([])
})
