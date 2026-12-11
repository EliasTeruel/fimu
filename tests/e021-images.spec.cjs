/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')
const origin = 'http://127.0.0.1:3106'
const out = process.env.E06_EVIDENCE_DIR || path.resolve(__dirname, '../output/e021')
const save = (name, data) => { fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(data, null, 2)) }
// Local pathname deliberately exercises the current includes('cloudinary.com') helper.
// No Cloudinary hostname or provider request is used, even in the mock.
const source = id => `${origin}/fixtures/cloudinary.com/image/upload/v1/synthetic-${id}.jpg`
const products = Array.from({ length: 18 }, (_, i) => ({ id: 9100 + i, nombre: `Fixture ${i}`, precio: 100, stock: 1, estado: 'disponible', descripcion: 'Synthetic only', imagenUrl: source(i), imagenes: [0, 1, 2].map(j => ({ id: i * 4 + j, orden: j, esPrincipal: j === 0, url: source(i * 4 + j) })) }))
const rasterCache = new Map()
async function raster(url) {
  const key = url.pathname
  if (!rasterCache.has(key)) rasterCache.set(key, (async () => {
    const id = Number(key.match(/synthetic-(\d+)/)?.[1] || 0)
    const [w, h] = [[1600, 1600], [1600, 2000], [2000, 1200]][id % 3]
    const lines = Array.from({ length: 70 }, (_, i) => `<path d="M0 ${i * 31} L${w} ${i * 29}" stroke="${i % 2 ? '#604020' : '#9ab1c8'}" stroke-width="9"/>`).join('')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#eee"/>${lines}<rect x="200" y="100" width="900" height="900" fill="#406080"/></svg>`
    let pipeline = sharp(Buffer.from(svg))
    const size = Number(key.match(/w_(\d+)/)?.[1])
    if (size) pipeline = pipeline.resize(size, size, { fit: 'inside' })
    return size ? pipeline.webp({ quality: size === 400 ? 80 : 85 }).toBuffer() : pipeline.jpeg({ quality: 95 }).toBuffer()
  })())
  return rasterCache.get(key)
}
async function fixture(page, { broken = false, missing = false, finalCatalog = false, failedPlaceholder = false } = {}) {
  const state = { phase: 'initial', requests: [], blocked: [], errors: [], api: [] }
  page.on('pageerror', e => state.errors.push(e.message))
  await page.routeWebSocket('**/*', socket => process.env.E022_DEV === '1' && socket.url().startsWith('ws://127.0.0.1:3106/_next/hmr?') ? socket.connectToServer() : socket.close())
  await page.addInitScript(() => {
    window.e021Vitals = { lcp: [], shifts: [] }
    new PerformanceObserver(list => list.getEntries().forEach(e => window.e021Vitals.lcp.push({ time: e.startTime, tag: e.element?.tagName, url: e.url }))).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver(list => list.getEntries().forEach(e => window.e021Vitals.shifts.push({ value: e.value, recentInput: e.hadRecentInput }))).observe({ type: 'layout-shift', buffered: true })
  })
  await page.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url())
    if (finalCatalog && url.hostname === 'res.cloudinary.com' && url.pathname.startsWith('/e022-synthetic/image/upload/')) {
      const width = Number(url.pathname.match(/w_(\d+)/)?.[1] || 1600)
      const body = broken ? Buffer.from('synthetic 404') : await sharp({ create: { width, height: width, channels: 3, background: '#ddd' } }).webp().toBuffer()
      state.requests.push({ url: url.href, status: broken ? 404 : 200, bytes: body.length })
      return route.fulfill({ status: broken ? 404 : 200, contentType: broken ? 'text/plain' : 'image/webp', body })
    }
    if (url.origin !== origin) { state.blocked.push(url.origin); return route.abort() }
    if (finalCatalog && url.pathname === '/product-placeholder.svg') {
      state.requests.push({ url: url.href, status: failedPlaceholder ? 404 : 200 })
      if (failedPlaceholder) return route.fulfill({ status: 404, body: '' })
      return route.continue() // Verify the actual local asset served by Next.
    }
    if (url.pathname.startsWith('/api/')) {
      state.api.push(url.pathname + url.search)
      if (url.pathname === '/api/sesion') return route.fulfill({ json: { sessionId: 'synthetic-e021' } })
      if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: 0 } })
      if (url.pathname === '/api/carrito') return route.fulfill({ json: [] })
      if (url.pathname === '/api/configuracion/categorias') return route.fulfill({ json: [{ categoria: 'fimu', visible: true }] })
      if (url.pathname === '/api/productos/publico') {
        const p = Number(url.searchParams.get('page') || 1)
        const list = finalCatalog ? [{ ...products[0], imagenes: [], imagenUrl: missing ? null : 'https://res.cloudinary.com/e022-synthetic/image/upload/v1/photo.jpg' }] : missing ? [{ ...products[0], imagenUrl: null, imagenes: [] }] : p === 1 ? products.slice(0, 12) : products.slice(12)
        return route.fulfill({ json: { productos: list, pagination: { page: p, hasMore: !finalCatalog && !missing && p === 1 } } })
      }
      if (url.pathname.startsWith('/api/productos/')) return route.fulfill({ json: products[0] })
      state.blocked.push(url.pathname); return route.abort()
    }
    if (url.pathname.startsWith('/fixtures/') || url.pathname === '/placeholder.png') {
      const body = broken || missing ? Buffer.from('synthetic 404') : await raster(url)
      state.requests.push({ phase: state.phase, url: url.href, bytes: body.length, status: broken || missing ? 404 : 200 })
      return route.fulfill({ status: broken || missing ? 404 : 200, contentType: broken || missing ? 'text/plain' : url.pathname.includes('w_') ? 'image/webp' : 'image/jpeg', body })
    }
    if (req.method() === 'GET' && (['/', '/accesorios', '/favicon.ico'].includes(url.pathname) || url.pathname.startsWith('/_next/static/'))) return route.continue()
    state.blocked.push(url.pathname); return route.abort()
  })
  return state
}
async function snapshot(page) {
  await page.waitForTimeout(350)
  return page.evaluate(() => ({
    dpr: devicePixelRatio, vitals: window.e021Vitals,
    images: [...document.images].map(img => {
      const b = img.getBoundingClientRect(), css = getComputedStyle(img)
      const cw = b.width - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight), ch = b.height - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom)
      const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight)
      return { src: img.getAttribute('src'), currentSrc: img.currentSrc, srcset: img.getAttribute('srcset'), sizes: img.getAttribute('sizes'), loading: img.loading, fetchPriority: img.fetchPriority, natural: [img.naturalWidth, img.naturalHeight], box: [b.width, b.height], painted: img.naturalWidth ? [img.naturalWidth * scale, img.naturalHeight * scale] : null, visible: b.top < innerHeight && b.bottom > 0, complete: img.complete }
    }),
    resources: performance.getEntriesByType('resource').filter(r => new URL(r.name).pathname.startsWith('/fixtures/') || new URL(r.name).pathname === '/placeholder.png').map(r => ({ name: r.name, initiatorType: r.initiatorType, transferSize: r.transferSize, encodedBodySize: r.encodedBodySize })),
  }))
}
for (const width of [390, 768, 1280, 1920]) for (const dpr of [1, 2]) test(`baseline ${width} DPR${dpr}`, async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: dpr, serviceWorkers: 'block' })
  const page = await context.newPage(), state = await fixture(page)
  const measurements = {}
  try {
    await page.goto(origin)
    await expect(page.locator('main h3')).toHaveCount(12)
    await expect(page.locator('main img').first()).toHaveJSProperty('naturalWidth', 400)
    measurements.initial = await snapshot(page)
    state.phase = 'pagination'
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(page.locator('main h3')).toHaveCount(18)
    measurements.pagination = await snapshot(page)
    state.phase = 'modal'
    await page.getByRole('button', { name: 'Ver detalles de Fixture 0', exact: true }).click()
    await expect(page.locator('img[src*="w_800"]')).toHaveJSProperty('naturalWidth', 800)
    measurements.modal = await snapshot(page)
    state.phase = 'change'
    await page.getByRole('button', { name: 'Ir a imagen 2', exact: true }).click()
    await expect(page.locator('img[src*="w_800"]')).toHaveJSProperty('naturalWidth', 640)
    measurements.change = await snapshot(page)
    state.phase = 'zoom'
    await page.locator('[title="Click para ver en pantalla completa"]').click()
    await expect(page.locator('img[src$="synthetic-1.jpg"]').last()).toHaveJSProperty('naturalWidth', 1600)
    measurements.zoom = await snapshot(page)
    expect(state.errors).toEqual([])
    // Next Link prefetches are intentionally blocked; no business route executes.
    expect(state.blocked.filter(p => !['/carrito', '/como-comprar', '/preguntas-frecuentes', '/login'].includes(p))).toEqual([])
  } finally {
    save(`baseline-${width}-${dpr}`, { width, dpr, fixtureOnly: true, ...state, measurements })
    await context.close()
  }
})

// Final integration uses the real catalog and asset; historical E02.1 assertions remain intact.
for (const width of [390, 768, 1280, 1920]) for (const dpr of [1, 2]) {
  test(`E02.2 catalog ${width} DPR${dpr}: valid, 404, missing and terminal fallback`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: dpr, serviceWorkers: 'block' })
    const results = []
    try {
      for (const scenario of [{}, { broken: true }, { missing: true }, { broken: true, failedPlaceholder: true }]) {
        const page = await context.newPage()
        const state = await fixture(page, { finalCatalog: true, ...scenario })
        await page.goto(origin)
        await expect(page.locator('main h3')).toHaveCount(1)
        const image = page.locator('main img')
        if (scenario.failedPlaceholder) {
          await expect(page.locator('main [role="img"]')).toHaveAccessibleName('Sin fotografía disponible de Fixture 0')
          await expect(image).toHaveCount(0)
        } else {
          await expect(image).toHaveJSProperty('complete', true)
          await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
          const m = await image.evaluate(img => ({ src: img.currentSrc, srcset: img.srcset, sizes: img.sizes, alt: img.alt, fit: getComputedStyle(img).objectFit, width: img.clientWidth, height: img.clientHeight }))
          const slot = width >= 1280 ? 292 : width >= 768 ? (width - 80) / 3 : (width - 48) / 2
          expect(Math.abs(m.width - slot)).toBeLessThan(1)
          expect(m.height).toBe(m.width)
          expect(m.fit).toBe('contain')
          if (scenario.broken || scenario.missing) {
            expect(m.src).toBe(origin + '/product-placeholder.svg')
            expect(m.srcset).toBe(''); expect(m.sizes).toBe('')
            expect(m.alt).toBe('Sin fotografía disponible de Fixture 0')
          } else {
            const selected = [192, 256, 320, 384, 480, 640, 768].find(w => w >= slot * dpr)
            expect(m.src).toContain(`/w_${selected},c_scale,`)
            expect(m.srcset.split(', ')).toHaveLength(7)
            expect(m.sizes).toContain('(min-width: 1280px) 292px')
            expect(m.alt).toBe('Fixture 0')
          }
          results.push({ scenario, image: m })
        }
        const count = state.requests.length
        await page.waitForTimeout(250)
        expect(state.requests).toHaveLength(count)
        expect(count).toBe(scenario.broken ? 2 : 1)
        expect(new Set(state.requests.map(r => r.url)).size).toBe(count)
        expect(state.errors).toEqual([])
        results.push({ scenario, ...state })
        await page.close()
      }
    } finally {
      save(`final-catalog-${width}-${dpr}`, results)
      await context.close()
    }
  })
}
test('defect: DPR2 desktop card supplies enough intrinsic pixels', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, serviceWorkers: 'block' })
  try {
    const page = await context.newPage(); await fixture(page); await page.goto(origin)
    await expect(page.locator('main img').first()).toHaveJSProperty('naturalWidth', 400)
    const data = await snapshot(page); save('defect-density', data)
    expect(data.images[0].natural[0]).toBeGreaterThanOrEqual(Math.ceil(data.images[0].painted[0] * 2))
  } finally { await context.close() }
})
test('defect: missing image has a usable local placeholder', async ({ page }) => {
  await fixture(page, { missing: true }); await page.goto(origin)
  await expect(page.locator('main img')).toHaveCount(1)
  save('defect-placeholder', { exists: fs.existsSync(path.resolve(__dirname, '../public/placeholder.png')), measurement: await snapshot(page) })
  expect(fs.existsSync(path.resolve(__dirname, '../public/placeholder.png'))).toBe(true)
})
test('defect: failed modal image exits loading state', async ({ page }) => {
  await fixture(page, { broken: true }); await page.goto(origin)
  await page.getByRole('button', { name: 'Ver detalles de Fixture 0', exact: true }).click()
  await expect(page.locator('img[src*="w_800"]')).toHaveJSProperty('complete', true)
  save('defect-error', await snapshot(page))
  await expect(page.locator('.fixed .animate-spin')).toHaveCount(0, { timeout: 1000 })
})
