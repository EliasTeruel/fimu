/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), http = require('node:http'), assert = require('node:assert/strict')
const { chromium } = require('playwright')
const origin = 'http://127.0.0.1:3106'
const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
const imageUrl = origin + '/fixture.png'
const product = { id: 91001, nombre: 'Existing fixture', descripcion: 'Synthetic', precio: 100, stock: 1, imagenUrl: null, categoria: 'fimu', imagenes: [{ id: 1, url: imageUrl, orden: 0, esPrincipal: true }] }
const auth = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }); res.end(JSON.stringify(user)) })
const chunks = require('../e04/chunks.cjs')('/work/.next/static/chunks').map(chunk => ({ ...chunk,
  editor: chunk.sources.some(s => s.includes('components/ImageEditor.tsx')),
  crop: chunk.sources.some(s => s.includes('react-image-crop')),
  config: chunk.sources.some(s => s.includes('components/ReservaConfig.tsx')),
}))
const editorFiles = chunks.filter(c => c.editor || c.crop).map(c => c.file)
const fault = { delay: 0, fail: false, hits: 0 }
const samples = [], checks = []
let fixturePng
async function setup(browser, width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block' })
  const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const exp = Math.floor(Date.now() / 1000) + 3600
  const token = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp, aud: 'authenticated' })}.synthetic`
  await context.addCookies([{ name: 'sb-127-auth-token', value: 'base64-' + encode({ access_token: token, refresh_token: 'synthetic', token_type: 'bearer', expires_in: 3600, expires_at: exp, user }), url: origin }])
  const page = await context.newPage(), state = { errors: [], saves: [], edited: 0, unknown: [] }
  page.on('pageerror', error => state.errors.push(error.message))
  await page.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url())
    if (editorFiles.some(file => url.pathname.endsWith('/' + file)) && (fault.delay || fault.fail)) {
      fault.hits++
      if (fault.delay) await new Promise(resolve => setTimeout(resolve, fault.delay))
      if (fault.fail) return route.fulfill({ status: 503, body: 'Synthetic chunk failure' })
    }
    if (url.origin === 'http://127.0.0.1:3109') return route.fulfill({ json: user })
    if (url.hostname === 'upload-widget.cloudinary.com') return route.fulfill({ contentType: 'application/javascript', body: 'window.cloudinary={createUploadWidget:()=>({open(){},close(){},destroy(){return Promise.resolve()}})};' })
    if (url.hostname === 'api.cloudinary.com') { state.edited++; return route.fulfill({ json: { secure_url: imageUrl.replace('fixture', 'edited') } }) }
    if (url.origin !== origin) { state.unknown.push(url.href); return route.abort() }
    if (['/fixture.png', '/edited.png', '/_next/image'].includes(url.pathname)) return route.fulfill({ contentType: 'image/png', body: fixturePng })
    if (!url.pathname.startsWith('/api/')) return route.continue()
    if (url.pathname === '/api/usuarios') return route.fulfill({ json: { id: 7, isAdmin: true } })
    if (url.pathname === '/api/sesion') return route.fulfill({ json: { sessionId: 'synthetic-e041' } })
    if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: 0 } })
    if (url.pathname === '/api/configuracion/categorias') return route.fulfill({ json: [] })
    if (url.pathname.startsWith('/api/productos')) {
      if (request.method() !== 'GET') { state.saves.push(request.postDataJSON()); return route.fulfill({ json: { id: 91001 } }) }
      return route.fulfill({ json: url.pathname === '/api/productos' ? [product] : product })
    }
    state.unknown.push(url.pathname); return route.abort()
  })
  return { context, page, state }
}
async function form(page) {
  await page.getByRole('button', { name: /Editar/ }).first().click()
  return page.locator('form').getByRole('button', { name: /Editar/ })
}
async function measure(browser, width, iteration) {
  const { context, page, state } = await setup(browser, width)
  const cdp = await context.newCDPSession(page); await cdp.send('Performance.enable')
  await page.goto(origin + '/admin'); await page.getByText('Existing fixture', { exact: true }).waitFor()
  await page.waitForTimeout(1200)
  const resources = () => page.evaluate(() => performance.getEntriesByType('resource').filter(r => new URL(r.name).pathname.endsWith('.js')).map(r => ({ url: r.name, encoded: r.encodedBodySize, decoded: r.decodedBodySize, transfer: r.transferSize })))
  const initial = await resources(), metrics = (await cdp.send('Performance.getMetrics')).metrics
  const opener = await form(page), times = {}
  for (const phase of ['open', 'reopen']) {
    await page.evaluate(() => { window.editorStart = performance.now() })
    await opener.click(); await page.getByRole('heading', { name: 'Editar Imagen', exact: true }).waitFor()
    await page.locator('.ReactCrop__crop-selection').waitFor()
    times[phase] = await page.evaluate(() => performance.now() - window.editorStart)
    await page.getByRole('heading', { name: 'Editar Imagen', exact: true }).locator('..').getByRole('button', { name: 'Cancelar', exact: true }).click()
  }
  samples.push({ width, iteration, initial, after: await resources(), metrics, times })
  assert.deepEqual(state.errors, []); assert.deepEqual(state.unknown, [])
  await context.close()
}
async function functional(browser) {
  if (process.env.VARIANT === 'after') {
    fault.delay = 2000
    const { context, page } = await setup(browser, 390)
    await page.goto(origin + '/admin'); const opener = await form(page); await opener.click()
    await page.getByRole('status').filter({ hasText: 'Cargando editor' }).waitFor()
    await page.screenshot({ path: '/evidence/loading.png' })
    await page.keyboard.press('Escape'); await page.getByRole('dialog').waitFor({ state: 'hidden' })
    await page.waitForTimeout(2300)
    assert.equal(await page.getByRole('heading', { name: 'Editar Imagen', exact: true }).count(), 0)
    assert.equal(await opener.evaluate(el => el === document.activeElement), true)
    fault.delay = 0
    await opener.click(); await page.locator('.ReactCrop__crop-selection').waitFor()
    await context.close(); checks.push('cancel during load, ignore late completion, restore focus, reopen')
    fault.fail = true
    const retry = await setup(browser, 390)
    await retry.page.goto(origin + '/admin'); await (await form(retry.page)).click()
    await retry.page.getByRole('alert').filter({ hasText: 'No pudimos cargar' }).waitFor()
    for (let i = 0; i < 5; i++) {
      await retry.page.keyboard.press('Tab')
      assert.ok(await retry.page.evaluate(() => document.querySelector('dialog').contains(document.activeElement)))
    }
    await retry.page.screenshot({ path: '/evidence/error.png' })
    fault.fail = false
    await retry.page.getByRole('button', { name: 'Reintentar', exact: true }).click()
    await retry.page.locator('.ReactCrop__crop-selection').waitFor()
    assert.ok(fault.hits > 0)
    await retry.context.close(); checks.push('chunk failure, focus trap, successful retry')
  }
  const { context, page, state } = await setup(browser)
  await page.goto(origin + '/admin'); await (await form(page)).click()
  await page.locator('.ReactCrop__crop-selection').press('ArrowRight')
  await page.getByRole('button', { name: 'Guardar', exact: true }).click()
  await page.getByRole('button', { name: /Aceptar/ }).click()
  await page.getByRole('button', { name: 'Actualizar', exact: true }).click()
  await page.waitForFunction(() => !document.querySelector('form'))
  assert.equal(state.edited, 1); assert.equal(state.saves.length, 1)
  assert.deepEqual(state.saves[0].imagenes, [{ id: 1, url: imageUrl.replace('fixture', 'edited'), orden: 0, esPrincipal: true }])
  assert.deepEqual(state.errors, []); assert.deepEqual(state.unknown, [])
  await page.screenshot({ path: '/evidence/saved.png' })
  await context.close(); checks.push('crop, save blob, mocked upload, persist image id/order/principal')
}
async function main() {
  fixturePng = await require('sharp')({ create: { width: 200, height: 200, channels: 3, background: '#ffffff' } }).png().toBuffer()
  await new Promise(resolve => auth.listen(3109, '127.0.0.1', resolve))
  const browser = await chromium.launch()
  try {
    const probe = await browser.newPage(); let blocked = false
    try { await probe.goto('http://1.1.1.1', { timeout: 3000 }) } catch { blocked = true }
    assert.ok(blocked); await probe.close()
    fs.writeFileSync('/evidence/isolation.json', JSON.stringify({ browserBlocked: blocked, network: 'loopback only', node: process.version, chromium: browser.version(), cache: 'disabled by fixture interception', sourceMaps: 'lab only', serverRoleLookup: 'mocked only in disposable admin layout', variant: process.env.VARIANT }))
    fs.writeFileSync('/evidence/chunks.json', JSON.stringify(chunks, null, 2))
    for (const width of [390, 1280]) for (let i = 1; i <= 3; i++) {
      await measure(browser, width, i)
      fs.writeFileSync('/evidence/samples.json', JSON.stringify(samples, null, 2))
    }
    await functional(browser)
    fs.writeFileSync('/evidence/checks.json', JSON.stringify(checks, null, 2))
    console.log(`${samples.length} samples; ${checks.join('; ')}`)
  } finally { await browser.close(); await new Promise(resolve => auth.close(resolve)) }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
