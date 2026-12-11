/* eslint-disable @typescript-eslint/no-require-imports */
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const { chromium } = require('@playwright/test')

// Execute the real component with React in Chrome, without a server or app build.
const modules = {}
for (const [name, file] of Object.entries({
  react: 'react/cjs/react.production.js',
  'react/jsx-runtime': 'react/cjs/react-jsx-runtime.production.js',
  'react-dom': 'react-dom/cjs/react-dom.production.js',
  'react-dom/client': 'react-dom/cjs/react-dom-client.production.js',
  scheduler: 'scheduler/cjs/scheduler.production.js',
})) modules[name] = fs.readFileSync(path.join('node_modules', file), 'utf8')
for (const [name, file] of Object.entries({
  '@/lib/cloudinary-utils': 'lib/cloudinary-utils.ts',
  card: 'app/components/ProductoCard.tsx',
})) modules[name] = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText
const script = `const sources = ${JSON.stringify(modules)}; const cache = {};
function require(name) {
  if (!cache[name]) { const module = { exports: {} }; cache[name] = module;
    new Function('require', 'module', 'exports', sources[name])(require, module, module.exports); }
  return cache[name].exports;
}
const React = require('react');
const root = require('react-dom/client').createRoot(document.getElementById('root'));
window.renderProduct = (id, url, name = 'Producto de prueba') => {
  require('react-dom').flushSync(() => root.render(React.createElement(require('card').default, {
    producto: { id, nombre: name, precio: 100, stock: 1, imagenUrl: url }, index: 0
  })));
};`
const placeholder = fs.readFileSync('public/product-placeholder.svg')
const photo = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#ddd"/></svg>'
const valid = 'https://res.cloudinary.com/fixture/image/upload/v1/photo.jpg'
let browser, css
before(async () => {
  const dir = process.env.E02_CSS_DIR || '.next-sec01-validation/.next/static/chunks'
  css = fs.readdirSync(dir).filter(f => f.endsWith('.css')).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
  browser = await chromium.launch({ channel: 'chrome', headless: true })
})
after(async () => { await browser?.close() })

async function fixture(run, failPlaceholder = false) {
  const context = await browser.newContext({ serviceWorkers: 'block' })
  const requests = [], errors = []
  try {
    await context.routeWebSocket('**/*', socket => socket.close())
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.href === 'http://fixture.invalid/') return route.fulfill({ contentType: 'text/html',
        body: `<html><head><style>${css}</style></head><body><div id="root" style="width:292px"></div></body></html>` })
      requests.push(url.href)
      if (url.pathname === '/product-placeholder.svg') return route.fulfill({ status: failPlaceholder ? 404 : 200, contentType: 'image/svg+xml', body: failPlaceholder ? '' : placeholder })
      if (url.hostname === 'res.cloudinary.com' && url.pathname.endsWith('/photo.jpg')) return route.fulfill({ contentType: 'image/svg+xml', body: photo })
      if (url.pathname.endsWith('/missing.jpg')) return route.fulfill({ status: 404, body: '' })
      return route.abort()
    })
    const page = await context.newPage()
    page.on('pageerror', e => errors.push(e.message))
    await page.goto('http://fixture.invalid/')
    await page.addScriptTag({ content: script })
    await run(page, requests)
    assert.deepEqual(errors, [])
  } finally { await context.close() }
}
async function render(page, id, url) {
  await page.evaluate(([id, url]) => window.renderProduct(id, url), [id, url])
}
async function loaded(page, isPlaceholder) {
  await page.waitForFunction(expected => {
    const img = document.querySelector('img')
    return img?.complete && img.naturalWidth > 0 && img.src.endsWith('/product-placeholder.svg') === expected
  }, isPlaceholder)
  const image = await page.locator('img').evaluate(img => ({
    srcset: img.srcset, sizes: img.sizes, alt: img.alt,
    fit: getComputedStyle(img).objectFit, width: img.clientWidth, height: img.clientHeight,
  }))
  assert.equal(image.fit, 'contain')
  assert.equal(image.width, 292)
  assert.equal(image.height, 292)
  if (isPlaceholder) {
    assert.equal(image.srcset, '')
    assert.equal(image.sizes, '')
    assert.match(image.alt, /Sin fotografía disponible de Producto de prueba/)
  } else {
    assert.equal(image.srcset.split(', ').length, 7)
    assert.match(image.sizes, /min-width: 1280px/)
    assert.equal(image.alt, 'Producto de prueba')
  }
}
test('valid photo retains responsive srcset/sizes and square contain', () => fixture(async (page, requests) => {
  await render(page, 1, valid)
  await loaded(page, false)
  assert.equal(requests.length, 1)
}))
for (const url of [null, '', '   ', '/product-placeholder.svg', 'http://[invalid', '/missing.jpg', valid.replace('photo.jpg', 'missing.jpg')]) {
  test(`missing/invalid/404 photo recovers: ${JSON.stringify(url)}`, () => fixture(async (page, requests) => {
    await render(page, 1, url)
    await loaded(page, true)
    const count = requests.length
    await page.waitForTimeout(200)
    assert.equal(requests.length, count)
    assert.equal(requests.filter(u => u.endsWith('/product-placeholder.svg')).length, 1)
    assert.ok(count <= 2)
    assert.equal(new Set(requests).size, count)
  }))
}
test('failed placeholder terminates recovery with accessible text and no repeated requests', () => fixture(async (page, requests) => {
  await render(page, 1, '/missing.jpg')
  await page.getByRole('img', { name: 'Sin fotografía disponible de Producto de prueba' }).filter({ hasText: 'Sin fotografía disponible' }).waitFor()
  assert.equal(await page.locator('img').count(), 0)
  assert.equal(await page.locator('[role="img"]').evaluate(el => el.parentElement.clientHeight), 292)
  await render(page, 1, '/missing.jpg')
  await page.waitForTimeout(200)
  assert.equal(requests.length, 2)
  await render(page, 2, valid)
  await loaded(page, false)
}, true))
test('changing product or URL resets recovery, including returning to an earlier product', () => fixture(async (page) => {
  await render(page, 1, '/missing.jpg')
  await loaded(page, true)
  await render(page, 1, valid)
  await loaded(page, false)
  await render(page, 2, null)
  await loaded(page, true)
  await render(page, 1, valid)
  await loaded(page, false)
  await render(page, 3, '/missing.jpg')
  await loaded(page, true)
  // Same failed URL but new product must mount a fresh photo attempt.
  await render(page, 4, '/missing.jpg')
  await loaded(page, true)
}))
