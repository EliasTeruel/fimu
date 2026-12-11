const fs = require('node:fs')
const assert = require('node:assert/strict')
const { chromium } = require('/work/node_modules/playwright')
const { default: AxeBuilder } = require('/work/node_modules/@axe-core/playwright')
const origin = 'http://127.0.0.1:3106'
const results = []
async function main() {
  const browser = await chromium.launch({ headless: true })
  try {
    for (const width of [390, 768, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: 'block' })
      const page = await context.newPage()
      const errors = [], calls = [], violations = [], zoomControls = []
      let member = false, state = 'disponible', pendingPost, pendingPostReady, holdPost = false
      const product = () => ({ id: 9501, nombre: 'Prenda E05', descripcion: 'Prenda sintética de validación', precio: 100, stock: 1, estado: state, categoria: 'fimu', imagenUrl: '/file.svg', imagenes: [{ id: 1, url: '/file.svg', orden: 0, esPrincipal: true }], reservaTiempo: null })
      page.on('pageerror', error => errors.push(error.message))
      await context.routeWebSocket('**/*', socket => socket.close())
      await context.route('**/*', async route => {
        const request = route.request(), url = new URL(request.url())
        if (url.origin !== origin) return route.abort()
        if (!url.pathname.startsWith('/api/')) return route.continue()
        let body
        if (url.pathname === '/api/sesion') body = { sessionId: 'synthetic-e05' }
        else if (url.pathname === '/api/carrito/count') body = { count: member ? 1 : 0 }
        else if (url.pathname === '/api/configuracion/categorias') body = [{ categoria: 'fimu', visible: true }]
        else if (url.pathname === '/api/productos/publico') body = { productos: [product()], pagination: { page: 1, hasMore: false } }
        else if (url.pathname === '/api/productos/9501') body = product()
        else if (url.pathname === '/api/productos/9501/disponibilidad') body = { id: 9501, estado: state, precio: 100, stock: 1, reservaTiempo: null }
        else if (url.pathname === '/api/carrito/estado/9501') body = { enCarrito: member }
        else if (url.pathname === '/api/carrito' && request.method() === 'POST') {
          const sent = request.postDataJSON()
          assert.equal(sent.productoId, 9501)
          assert.equal(Object.hasOwn(sent, 'sessionId'), false)
          assert.equal(Object.hasOwn(sent, 'usuarioId'), false)
          if (holdPost) { pendingPost = route; pendingPostReady(); return }
          member = true; body = { success: true }
        } else if (url.pathname === '/api/carrito') body = []
        else throw new Error(`Unexpected fixture endpoint ${url.pathname}`)
        calls.push({ path: url.pathname, bytes: Buffer.byteLength(JSON.stringify(body)), method: request.method() })
        await route.fulfill({ json: body })
      })
      try {
        await page.goto(origin)
        const opener = page.getByRole('button', { name: 'Ver detalles de Prenda E05', exact: true })
        await opener.click()
        const dialog = page.getByRole('dialog', { name: 'Prenda E05', exact: true })
        await dialog.waitFor()
        await page.getByRole('button', { name: /Agregar al Carrito/ }).waitFor()
        for (const key of ['Tab', 'Shift+Tab']) for (let i = 0; i < 12; i++) {
          await page.keyboard.press(key)
          assert.equal(await page.evaluate(() => document.querySelector('dialog').contains(document.activeElement)), true)
        }
        await page.waitForFunction(() => { const img = document.querySelector('dialog img'); return img?.complete && img.naturalWidth > 0 })
        await page.screenshot({ path: `/evidence/modal-${width}.png` })
        const axe = await new AxeBuilder({ page }).include('dialog').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
        violations.push(...axe.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target) })))
        assert.deepEqual(violations, [], 'modal axe violations')
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        await page.getByRole('button', { name: 'Ampliar imagen de Prenda E05' }).click()
        await page.getByRole('dialog', { name: 'Vista ampliada de Prenda E05' }).waitFor()
        await page.waitForFunction(() => { const img = document.querySelector('dialog img'); return img?.complete && img.naturalWidth > 0 })
        zoomControls.push(await page.getByRole('button', { name: 'Cerrar vista ampliada' }).evaluate(element => {
          const rect = element.getBoundingClientRect()
          const top = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
          return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, receivesPointer: element.contains(top), zIndex: getComputedStyle(element).zIndex }
        }))
        assert.equal(zoomControls[0].receivesPointer, true)
        await page.screenshot({ path: `/evidence/zoom-${width}.png` })
        if (width === 1280) await page.getByRole('button', { name: 'Cerrar vista ampliada' }).click()
        else await page.keyboard.press('Escape')
        await dialog.waitFor()
        if (width === 390) {
          // Wait for one real polling period: detail must not be requested again.
          await page.waitForTimeout(11000)
          assert.equal(calls.filter(c => c.path === '/api/productos/9501').length, 1)
          assert.equal(calls.filter(c => c.path === '/api/productos/9501/disponibilidad').length, 1)
          holdPost = true
          const postReady = new Promise(resolve => { pendingPostReady = resolve })
          await page.getByRole('button', { name: /Agregar al Carrito/ }).click()
          await postReady
          await page.waitForFunction(() => document.querySelector('dialog')?.textContent.includes('Agregando'))
          assert.ok(pendingPost)
          await page.keyboard.press('Escape')
          await opener.click()
          await dialog.waitFor()
          await pendingPost.fulfill({ json: { success: true } })
          await page.waitForTimeout(250)
          assert.equal(await dialog.count(), 1, 'late POST must not close reopened modal')
          holdPost = false
          await page.keyboard.press('Escape')
          member = true
          await opener.click()
          const inCart = page.getByRole('button', { name: /Ya en tu Carrito/ })
          await inCart.waitFor()
          assert.equal(await inCart.isDisabled(), true)
          await page.keyboard.press('Escape')
          member = false; state = 'reservado'
          await opener.click()
          await page.getByRole('button', { name: /Producto Reservado/ }).waitFor()
          state = 'disponible'
          await page.getByRole('button', { name: /Agregar al Carrito/ }).waitFor({ timeout: 15000 })
          assert.equal(await page.getByRole('button', { name: /Agregar al Carrito/ }).isEnabled(), true)
        }
        assert.deepEqual(errors, [])
        results.push({ width, passed: true, calls, violations, errors, zoomControls })
      } catch (error) {
        results.push({ width, passed: false, error: String(error), calls, violations, errors, zoomControls })
        await page.screenshot({ path: `/evidence/failure-${width}.png` })
        throw error
      } finally {
        fs.writeFileSync('/evidence/integration.json', JSON.stringify(results, null, 2))
        await context.close()
      }
    }
  } finally { await browser.close() }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
