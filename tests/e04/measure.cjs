/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), http = require('node:http'), assert = require('node:assert/strict')
const { chromium } = require('/work/node_modules/playwright')
const origin = 'http://127.0.0.1:3107'
const product = { id: 9501, nombre: 'Prenda E04', descripcion: 'Producto sintético', precio: 100, stock: 1, estado: 'disponible', categoria: 'fimu', imagenUrl: '/file.svg', imagenes: [{ id: 1, url: '/file.svg', orden: 0, esPrincipal: true }], reservaTiempo: null }
const unknown = [], samples = [], chunks = require('./chunks.cjs')('/work/.next/static/chunks')
const fault = { pattern: null, delay: 0, fail: false, hits: 0 }
// Real HTTP proxy preserves the browser cache. No Playwright route interception.
const proxy = http.createServer(async (req, res) => {
  const url = new URL(req.url, origin)
  if (url.pathname.startsWith('/api/')) {
    let body
    if (url.pathname === '/api/sesion') body = { sessionId: 'synthetic-e04' }
    else if (url.pathname === '/api/carrito/count') body = { count: 0 }
    else if (url.pathname === '/api/configuracion/categorias') body = [{ categoria: 'fimu', visible: true }, { categoria: 'accesorios', visible: true }]
    else if (url.pathname === '/api/productos/publico') body = { productos: [product], pagination: { page: 1, hasMore: false } }
    else if (url.pathname === '/api/productos/9501') body = product
    else if (url.pathname === '/api/productos/9501/disponibilidad') body = { id: 9501, estado: 'disponible', precio: 100, stock: 1, reservaTiempo: null }
    else if (url.pathname === '/api/carrito/estado/9501') body = { enCarrito: false }
    else if (url.pathname === '/api/carrito') body = []
    else { unknown.push(url.pathname); res.writeHead(404); res.end('{}'); return }
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); return
  }
  if (fault.pattern && fault.pattern.some(file => url.pathname.includes(file))) {
    fault.hits++
    if (fault.delay) await new Promise(resolve => setTimeout(resolve, fault.delay))
    if (fault.fail) { res.writeHead(503, { 'Cache-Control': 'no-store' }); res.end('Synthetic chunk failure'); return }
  }
  const upstream = http.request({ hostname: '127.0.0.1', port: 3106, path: req.url, method: req.method, headers: { ...req.headers, host: '127.0.0.1:3106' } }, response => { res.writeHead(response.statusCode, response.headers); response.pipe(res) })
  upstream.on('error', () => { res.writeHead(502); res.end() }); req.pipe(upstream)
})
fs.writeFileSync('/evidence/chunks.json', JSON.stringify(chunks, null, 2))
async function measure(browser, route, width, iteration) {
  const context = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: 'block' })
  const page = await context.newPage(), cdp = await context.newCDPSession(page)
  await cdp.send('Network.enable'); await cdp.send('Performance.enable')
  let phase = 'initial'
  const requests = new Map(), errors = []
  page.on('pageerror', e => errors.push(e.message))
  cdp.on('Network.requestWillBeSent', e => requests.set(e.requestId, { phase, url: e.request.url, type: e.type, prefetch: Boolean(e.request.headers['Next-Router-Prefetch']), encoded: 0 }))
  cdp.on('Network.responseReceived', e => Object.assign(requests.get(e.requestId) || {}, { cache: Boolean(e.response.fromDiskCache || e.response.fromPrefetchCache), status: e.response.status }))
  cdp.on('Network.loadingFinished', e => Object.assign(requests.get(e.requestId) || {}, { encoded: e.encodedDataLength }))
  const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]))
  const start = await metrics()
  await page.goto(origin + route)
  const opener = page.getByRole('button', { name: 'Ver detalles de Prenda E04', exact: true })
  await opener.waitFor(); await page.waitForTimeout(1500)
  const initial = await metrics()
  const timings = {}
  for (const stage of ['open', 'reopen']) {
    phase = stage
    await page.evaluate(() => { window.__e04start = performance.now() })
    await opener.click()
    await page.getByRole('dialog', { name: 'Prenda E04', exact: true }).waitFor()
    await page.getByRole('button', { name: /Agregar al Carrito/ }).waitFor()
    timings[stage] = await page.evaluate(() => performance.now() - window.__e04start)
    await page.waitForTimeout(250)
    timings[`${stage}Metrics`] = await metrics()
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    assert.equal(await opener.evaluate(el => el === document.activeElement), true)
  }
  phase = 'navigation'
  const next = '/carrito'
  const link = page.locator(`a[href="${next}"]:visible`).last()
  await link.click(); await page.waitForURL(origin + next)
  await page.waitForTimeout(1000)
  const resources = await page.evaluate(() => performance.getEntriesByType('resource').filter(r => r.name.includes('/_next/') && new URL(r.name).pathname.endsWith('.js')).map(r => ({ url: r.name, encoded: r.encodedBodySize, decoded: r.decodedBodySize, transfer: r.transferSize, start: r.startTime })))
  assert.deepEqual(errors, [])
  const js = [...requests.values()].filter(r => new URL(r.url).pathname.endsWith('.js'))
  samples.push({ route, width, iteration, initialScriptMs: (initial.ScriptDuration - start.ScriptDuration) * 1000, initialTaskMs: (initial.TaskDuration - start.TaskDuration) * 1000, timings, requests: js, resources })
  fs.writeFileSync('/evidence/samples.json', JSON.stringify(samples, null, 2))
  await context.close()
}
async function functional(browser) {
  const modal = chunks.filter(c => c.modal && !c.loader)
  if (!fs.existsSync('/work/app/components/ProductoModalLoader.tsx')) return
  assert.ok(modal.length, 'separate deferred modal chunk')
  const checks = []
  for (const route of ['/']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } }), page = await context.newPage()
    fault.pattern = modal.map(c => c.file); fault.delay = 1800; fault.fail = false; fault.hits = 0
    await page.goto(origin + route)
    const opener = page.getByRole('button', { name: 'Ver detalles de Prenda E04', exact: true })
    await opener.click()
    await page.getByRole('status').filter({ hasText: 'Cargando detalles' }).waitFor()
    await page.screenshot({ path: '/evidence/loader-loading.png' })
    await page.keyboard.press('Escape')
    await page.getByRole('dialog').waitFor({ state: 'hidden' })
    assert.equal(await opener.evaluate(el => el === document.activeElement), true)
    await page.waitForTimeout(2000)
    assert.equal(await page.getByRole('dialog').count(), 0, 'late import must not reopen')
    await opener.click(); await page.getByRole('button', { name: /Agregar al Carrito/ }).waitFor()
    await page.keyboard.press('Escape')
    await context.close(); checks.push({ route, closeWhileLoading: true, lateImportIgnored: true, reopen: true })
    const retryContext = await browser.newContext(), retry = await retryContext.newPage()
    fault.delay = 0; fault.fail = true
    await retry.goto(origin + route)
    await retry.getByRole('button', { name: 'Ver detalles de Prenda E04', exact: true }).click()
    await retry.getByRole('alert').filter({ hasText: 'No pudimos cargar' }).waitFor()
    await retry.screenshot({ path: '/evidence/loader-error.png' })
    const { default: AxeBuilder } = require('/work/node_modules/@axe-core/playwright')
    const axe = await new AxeBuilder({ page: retry }).include('dialog').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    assert.deepEqual(axe.violations.map(v => v.id), [])
    for (const key of ['Tab', 'Shift+Tab']) for (let i = 0; i < 5; i++) {
      await retry.keyboard.press(key)
      assert.equal(await retry.evaluate(() => document.querySelector('dialog').contains(document.activeElement)), true)
    }
    fault.fail = false
    await retry.getByRole('button', { name: 'Reintentar' }).click()
    await retry.getByRole('button', { name: /Agregar al Carrito/ }).waitFor()
    await retry.screenshot({ path: '/evidence/loader-recovered.png' })
    await retry.keyboard.press('Escape')
    assert.equal(await retry.getByRole('button', { name: 'Ver detalles de Prenda E04', exact: true }).evaluate(el => el === document.activeElement), true)
    await retryContext.close(); checks.push({ route, chunkFailure: true, focusTrap: true, retry: true, restoredFocus: true })
  }
  fault.pattern = null
  fs.writeFileSync('/evidence/loader-checks.json', JSON.stringify(checks, null, 2))
}
async function main() {
  await new Promise(resolve => proxy.listen(3107, '127.0.0.1', resolve))
  const browser = await chromium.launch()
  try {
    for (const width of [390, 1280]) for (const route of ['/', '/accesorios']) for (let iteration = 1; iteration <= 3; iteration++) await measure(browser, route, width, iteration)
    await functional(browser)
    assert.deepEqual(unknown, [])
    console.log(`${samples.length} production-browser samples completed; HTTP cache enabled`)
  } finally { await browser.close(); await new Promise(resolve => proxy.close(resolve)) }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
