/* eslint-disable @typescript-eslint/no-require-imports */
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const { chromium } = require('@playwright/test')

// Real modal + React and native image loading; minimal layout CSS fixture.
// All browser traffic is fulfilled in memory or aborted, including unrelated APIs.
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
  modal: 'app/components/ProductoModal.tsx',
  './Spinner': 'app/components/Spinner.tsx',
})) modules[name] = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText
modules['next/image'] = `exports.default = ({fill, unoptimized, quality, ...props}) => require('react').createElement('img', {
  ...props, style: fill ? {position:'absolute', width:'100%', height:'100%', inset:0} : undefined
});`
modules['./ReservaClock'] = modules['./Alert'] = 'exports.default = () => null;'
modules['@/lib/session'] = 'exports.getSessionId = async () => "fixture";'
modules['@/lib/supabase/client'] = 'exports.createClient = () => ({auth:{getUser:async () => ({data:{user:null}})}});'
const script = `const sources = ${JSON.stringify(modules)}; const cache = {};
function require(name) {
  if (!cache[name]) { const module = { exports: {} }; cache[name] = module;
    new Function('require', 'module', 'exports', sources[name])(require, module, module.exports); }
  return cache[name].exports;
}
const React = require('react');
const root = require('react-dom/client').createRoot(document.getElementById('root'));
window.renderProduct = (id, urls, open = true) => {
  require('react-dom').flushSync(() => root.render(React.createElement(require('modal').default, {
    producto: { id, nombre: 'Producto ' + id, precio: 100, stock: 1, descripcion: null,
      imagenUrl: null, imagenes: urls.map((url, i) => ({ id: i, url, orden: i, esPrincipal: i === 0 })) },
    isOpen: open, onClose: () => {}
  })));
};`
const placeholder = fs.readFileSync('public/product-placeholder.svg')
const photo = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#ddd"/></svg>'
const valid = 'https://res.cloudinary.com/fixture/image/upload/v1/photo.jpg'
let browser
before(async () => { browser = await chromium.launch({ channel: 'chrome', headless: true }) })
after(async () => { await browser?.close() })
async function fixture(run, failPlaceholder = false) {
  const context = await browser.newContext({ serviceWorkers: 'block' })
  const requests = [], errors = [], held = new Map()
  try {
    await context.routeWebSocket('**/*', socket => socket.close())
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.href === 'http://fixture.invalid/') return route.fulfill({ contentType: 'text/html',
        body: '<html><head><style>*{box-sizing:border-box}body{margin:0}button{border:0;padding:0}dialog{margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent}.fixed{position:fixed;inset:0}.flex{display:flex}.items-center{align-items:center}.justify-center{justify-content:center}.p-4{padding:16px}.w-full{width:100%}.h-full{height:100%}.max-w-2xl{max-width:672px}.object-contain{object-fit:contain}.relative{position:relative}.h-80{height:320px}.h-6{height:24px}.absolute{position:absolute}.top-4{top:16px}.right-4{right:16px}.z-10{z-index:10}</style></head><body><div id="root"></div></body></html>' })
      if (url.pathname.startsWith('/api/')) return route.fulfill({ status: url.pathname === '/api/carrito' ? 200 : 404, contentType: 'application/json', body: '[]' }).then(() => {})
      requests.push(url.href)
      if (url.pathname.startsWith('/held')) { held.set(url.pathname, route); return }
      if (url.pathname === '/product-placeholder.svg') return route.fulfill({ status: failPlaceholder ? 404 : 200, contentType: 'image/svg+xml', body: failPlaceholder ? '' : placeholder })
      if (url.pathname.endsWith('/photo.jpg')) return route.fulfill({ contentType: 'image/svg+xml', body: photo })
      if (url.pathname.endsWith('/missing.jpg')) return route.fulfill({ status: 404, body: '' })
      return route.abort()
    })
    const page = await context.newPage()
    page.on('pageerror', e => errors.push(e.message))
    await page.goto('http://fixture.invalid/')
    await page.addScriptTag({ content: script })
    await run(page, requests, held)
    assert.deepEqual(errors, [])
  } finally { await context.close() }
}
async function render(page, id, urls, open = true) {
  await page.evaluate(args => window.renderProduct(...args), [id, urls, open])
}
async function settled(page, suffix) {
  await page.waitForFunction(suffix => {
    const img = document.querySelector('img')
    return img?.src.endsWith(suffix) && img.complete && img.naturalWidth > 0 && !document.querySelector('[role="status"]')
  }, suffix)
}
async function hold(held, name) {
  for (let i = 0; i < 100 && !held.has(name); i++) await new Promise(resolve => setTimeout(resolve, 10))
  assert.ok(held.has(name), `request held: ${name}`)
  return held.get(name)
}
test('valid image settles spinner and preserves navigation and demand-loaded zoom', () => fixture(async (page, requests) => {
  await render(page, 1, [valid, '/photo.jpg'])
  await settled(page, '/photo.jpg')
  assert.match(requests[0], /w_640,h_288,c_limit,q_85,f_webp/)
  await page.getByRole('button', { name: 'Ir a imagen 2', exact: true }).click()
  await settled(page, '/photo.jpg')
  assert.equal(await page.locator('img').getAttribute('src'), '/photo.jpg')
  await page.getByRole('button', { name: 'Ir a imagen 1', exact: true }).click()
  await settled(page, '/photo.jpg')
  await page.locator('[title="Click para ver en pantalla completa"]').click()
  await settled(page, '/photo.jpg')
  assert.match(await page.locator('img').getAttribute('src'), /w_2560,h_1440,c_limit,q_95,f_webp/)
}))
test('404 recovers to local placeholder and clears spinner', () => fixture(async page => {
  await render(page, 1, ['/missing.jpg'])
  await settled(page, '/product-placeholder.svg')
  assert.equal(await page.locator('img').getAttribute('alt'), 'Sin fotografía disponible de Producto 1')
}))
for (const urls of [[], [''], ['   ']]) test(`absent URL ${JSON.stringify(urls)} uses local placeholder`, () => fixture(async (page, requests) => {
  await render(page, 1, urls)
  await settled(page, '/product-placeholder.svg')
  assert.deepEqual(requests, ['http://fixture.invalid/product-placeholder.svg'])
}))
test('failed placeholder terminates with accessible text', () => fixture(async page => {
  await render(page, 1, ['/missing.jpg'])
  await page.getByRole('img', { name: 'Sin fotografía disponible de Producto 1' }).filter({ hasText: 'Sin fotografía disponible' }).waitFor()
  assert.equal(await page.locator('img, [role="status"]').count(), 0)
}, true))
for (const status of [200, 404]) test(`rapid navigation ignores old ${status} event and waits for current image`, () => fixture(async (page, requests, held) => {
  await render(page, 1, ['/held-old.jpg', '/held-new.jpg'])
  const old = await hold(held, '/held-old.jpg')
  await page.evaluate(() => { window.oldImage = document.querySelector('img') })
  await page.getByRole('button', { name: 'Ir a imagen 2', exact: true }).click()
  const current = await hold(held, '/held-new.jpg')
  await old.fulfill({ status, contentType: 'image/svg+xml', body: status === 200 ? photo : '' }).catch(() => {})
  await page.evaluate(status => window.oldImage.dispatchEvent(new Event(status === 200 ? 'load' : 'error')), status)
  assert.equal(await page.getByRole('status').count(), 1)
  assert.equal(await page.locator('img').getAttribute('src'), '/held-new.jpg')
  await current.fulfill({ contentType: 'image/svg+xml', body: photo })
  await settled(page, '/held-new.jpg')
  assert.equal(requests.length, 2)
}))
test('product and URL changes reset failure and selected image; reopening settles cached photo', () => fixture(async page => {
  await render(page, 1, ['/photo.jpg', '/missing.jpg'])
  await settled(page, '/photo.jpg')
  await page.getByRole('button', { name: 'Ir a imagen 2', exact: true }).click()
  await settled(page, '/product-placeholder.svg')
  await render(page, 2, ['/held-product.jpg'])
  assert.equal(await page.getByRole('status').count(), 1)
  assert.equal(await page.locator('img').getAttribute('src'), '/held-product.jpg')
  await render(page, 2, ['/photo.jpg'])
  await settled(page, '/photo.jpg')
  await render(page, 2, ['/photo.jpg'], false)
  await render(page, 2, ['/photo.jpg'])
  await settled(page, '/photo.jpg')
}))
test('no automatic retries after both failures, including same-product rerenders', () => fixture(async (page, requests) => {
  await render(page, 1, ['/missing.jpg'])
  await page.getByRole('img').filter({ hasText: 'Sin fotografía disponible' }).waitFor()
  await render(page, 1, ['/missing.jpg'])
  await page.waitForTimeout(350)
  assert.deepEqual(requests, ['http://fixture.invalid/missing.jpg', 'http://fixture.invalid/product-placeholder.svg'])
}, true))
