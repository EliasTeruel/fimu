/* eslint-disable @typescript-eslint/no-require-imports */
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { chromium } = require('@playwright/test')
const sharp = require('sharp')

// Same in-memory transpilation approach as E02.1, restricted to these components.
function load(file, imports = {}) {
  const exports = {}
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, { exports, URL, require: name => {
    if (imports[name]) return imports[name]
    if (['react', 'react/jsx-runtime'].includes(name)) return require(name)
    throw new Error(`Unexpected import: ${name}`)
  } })
  return exports
}
const helpers = load('lib/cloudinary-utils.ts')
const Card = load('app/components/ProductoCard.tsx', { '@/lib/cloudinary-utils': helpers }).default
const Grid = load('app/components/ProductoGrid.tsx').default
const source = id => `https://res.cloudinary.com/e022b-synthetic/image/upload/v1/synthetic-${id}.jpg?keep=%2F#preview`
const product = (id, url = source(id)) => ({ id, nombre: `Fixture ${id}`, precio: 100,
  stock: 1, descripcion: null, imagenUrl: url, createdAt: new Date(0) })
const widths = [192, 256, 320, 384, 480, 640, 768]

test('width descriptors match transformations, preserve suffix, WebP80 and aspect ratio', () => {
  const result = helpers.productCardImage(source(0))
  const entries = result.srcSet.split(', ')
  assert.equal(entries.length, widths.length)
  entries.forEach((entry, i) => {
    const [src, descriptor] = entry.split(' ')
    assert.equal(descriptor, `${widths[i]}w`)
    const url = new URL(src)
    assert.equal(url.hostname, 'res.cloudinary.com')
    assert.match(url.pathname, new RegExp(`/w_${widths[i]},c_scale,q_80,f_webp,fl_progressive,fl_lossy/v1/`))
    assert.doesNotMatch(src, /h_|c_fill|c_limit|_next\/image/)
    assert.equal(url.search, '?keep=%2F')
    assert.equal(url.hash, '#preview')
  })
})

test('external, local, signed and previously transformed sources have no false descriptors', () => {
  for (const src of ['/photo.jpg', 'https://images.invalid/photo.jpg',
    source(0).replace('/v1/', '/w_100,c_fit/v1/'),
    source(0).replace('/v1/', '/s--signature--/v1/'),
    source(0).replace('res.cloudinary.com', 'res.cloudinary.com.invalid'),
    source(0) + ' space', source(0) + ',']) {
    const result = helpers.productCardImage(src)
    assert.equal(result.src, src)
    assert.equal(result.srcSet, undefined)
    assert.equal(result.sizes, undefined)
    const markup = renderToStaticMarkup(React.createElement(Card, { producto: product(0, src), index: 5 }))
    assert.doesNotMatch(markup, /srcSet=|srcset=|_next\/image/)
  }
})

test('card preserves principal image selection and early/lazy loading policy', () => {
  const producto = { ...product(0), imagenes: [{ url: source(1), esPrincipal: false }, { url: source(2), esPrincipal: true }] }
  const early = renderToStaticMarkup(React.createElement(Card, { producto, index: 0 }))
  const lazy = renderToStaticMarkup(React.createElement(Card, { producto, index: 4 }))
  assert.match(early, /synthetic-2/)
  assert.doesNotMatch(early, /synthetic-[01]/)
  assert.match(early, /fetchPriority="high"/)
  assert.match(lazy, /loading="lazy"/)
  assert.match(early, /object-contain/)
})

let browser, css
before(async () => {
  // Reuse the existing E02.1 compiled CSS and Chrome; no build, server or app imports.
  const cssDir = process.env.E02_CSS_DIR || '.next-sec01-validation/.next/static/chunks'
  css = fs.readdirSync(cssDir).filter(name => name.endsWith('.css'))
    .map(name => fs.readFileSync(path.join(cssDir, name), 'utf8')).join('\n')
  assert.match(css, /grid-cols-4/)
  browser = await chromium.launch({ channel: 'chrome', headless: true })
})
after(async () => { await browser?.close() })

// E02.1's three synthetic aspect ratios and Sharp raster mock, now width-only.
const ratios = [[1600, 1600], [1600, 2000], [2000, 1200]]
const rasterCache = new Map()
async function raster(id, width) {
  const key = `${id}-${width}`
  if (!rasterCache.has(key)) {
    const [w, h] = ratios[id]
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#eee"/><rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#604020" stroke-width="20"/></svg>`
    rasterCache.set(key, sharp(Buffer.from(svg)).resize({ width }).webp({ quality: 80 }).toBuffer())
  }
  return rasterCache.get(key)
}

for (const width of [390, 768, 1280, 1920, 639, 640, 767, 1023, 1024, 1279]) {
  for (const dpr of [1, 2]) test(`currentSrc / contain / sizes: ${width}px DPR${dpr}`, async () => {
    const context = await browser.newContext({ viewport: { width, height: 1400 }, deviceScaleFactor: dpr, serviceWorkers: 'block' })
    try {
      const page = await context.newPage()
      const errors = [], requests = []
      page.on('pageerror', error => errors.push(error.message))
      await context.routeWebSocket('**/*', socket => socket.close())
      const cards = ratios.map((_, id) => React.createElement(Card, { key: id, producto: product(id), index: id }))
      const markup = renderToStaticMarkup(React.createElement('main', {
        className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
      }, React.createElement(Grid, null, cards)))
      // Every request is fulfilled in memory or aborted. No route.continue().
      await context.route('**/*', async route => {
        const url = new URL(route.request().url())
        if (url.href === 'http://127.0.0.1:3106/') return route.fulfill({ contentType: 'text/html',
          body: `<!doctype html><html><head><style>${css}</style></head><body>${markup}</body></html>` })
        if (url.hostname === 'res.cloudinary.com' && /^\/e022b-synthetic\/image\/upload\/w_\d+,c_scale,q_80,f_webp,fl_progressive,fl_lossy\/v1\/synthetic-[0-2]\.jpg$/.test(url.pathname)) {
          const candidate = Number(url.pathname.match(/w_(\d+)/)[1])
          assert.ok(widths.includes(candidate))
          const id = Number(url.pathname.match(/synthetic-(\d)/)[1])
          const body = await raster(id, candidate)
          const metadata = await sharp(body).metadata()
          assert.equal(metadata.width, candidate)
          assert.ok(Math.abs(metadata.height / metadata.width - ratios[id][1] / ratios[id][0]) < 0.01)
          requests.push(url.href)
          return route.fulfill({ contentType: 'image/webp', body })
        }
        return route.abort()
      })
      await page.goto('http://127.0.0.1:3106/')
      await page.locator('img').evaluateAll(images => Promise.all(images.map(img => img.decode())))
      const measurements = await page.locator('img').evaluateAll(images => images.map(img => ({
        currentSrc: img.currentSrc, srcSet: img.srcset, sizes: img.sizes,
        fit: getComputedStyle(img).objectFit, box: img.getBoundingClientRect().width,
        height: img.getBoundingClientRect().height, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight,
      })))
      const slot = width >= 1280 ? 292 : width >= 1024 ? (width - 112) / 4 : width >= 768 ? (width - 80) / 3 : width >= 640 ? (width - 64) / 2 : (width - 48) / 2
      const expected = widths.find(candidate => candidate >= slot * dpr)
      assert.equal(measurements.length, 3)
      measurements.forEach((m, id) => {
        assert.equal(m.sizes, helpers.PRODUCT_CARD_SIZES)
        assert.equal(m.srcSet.split(', ').length, 7)
        assert.ok(Math.abs(m.box - slot) < 0.02)
        assert.ok(Math.abs(m.height - slot) < 0.02)
        assert.equal(m.fit, 'contain')
        assert.match(m.currentSrc, new RegExp(`/w_${expected},`))
        assert.ok(Math.abs(m.naturalHeight / m.naturalWidth - ratios[id][1] / ratios[id][0]) < 0.02)
      })
      assert.equal(requests.length, 3)
      assert.deepEqual(errors, [])
    } finally { await context.close() }
  })
}
