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
let browser
before(async () => { browser = await chromium.launch({ channel: 'chrome', headless: true }) })
after(async () => { await browser?.close() })
async function fixture(run, failPlaceholder = false, viewport = { width: 1280, height: 800 }, deviceScaleFactor = 1) {
  const context = await browser.newContext({ serviceWorkers: 'block', viewport, deviceScaleFactor })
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
      if (url.pathname.endsWith('/photo.jpg')) {
        const ratio = url.pathname.includes('/vertical/') ? 0.5 : url.pathname.includes('/square/') ? 1 : 2
        const w = Number(url.pathname.match(/w_(\d+)/)?.[1] || 4000)
        const h = Number(url.pathname.match(/h_(\d+)/)?.[1] || 4000)
        const width = Math.min(w, h * ratio, 4000)
        const height = width / ratio
        return route.fulfill({ contentType: 'image/svg+xml', body: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#ddd"/></svg>` })
      }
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

for (const width of [390, 768, 1280]) for (const dpr of [1, 2]) {
  for (const [shape, ratio] of [['vertical', 0.5], ['horizontal', 2], ['square', 1]]) {
    test(`modal/zoom ${width}px DPR${dpr} ${shape}`, () => fixture(async (page, requests) => {
      const urls = [1, 2].map(id => `https://res.cloudinary.com/fixture/image/upload/v1/${shape}/${id}/photo.jpg`)
      await render(page, 1, urls)
      await settled(page, '/photo.jpg')
      const bw = Math.min(width - 32, 672) - 32
      assert.equal(requests.length, 1)
      assert.ok(requests[0].includes(`w_${bw*dpr},h_${288*dpr},c_limit,q_85`))
      assert.ok(!requests.includes(urls[0]))
      const dimensions = await page.locator('img').evaluate(img => ({w:img.naturalWidth, h:img.naturalHeight, fit:getComputedStyle(img).objectFit, srcset:img.srcset}))
      assert.equal(dimensions.fit, 'contain')
      assert.equal(dimensions.srcset, '')
      assert.equal(dimensions.w / dimensions.h, ratio)
      assert.equal(dimensions.w, Math.min(bw*dpr, 288*dpr*ratio))
      await render(page, 1, urls)
      await page.waitForTimeout(50)
      assert.equal(requests.length, 1, 'rerender does not duplicate or preload zoom/next image')
      await page.locator('[title="Click para ver en pantalla completa"]').click()
      await settled(page, '/photo.jpg')
      assert.equal(requests.length, 2)
      assert.ok(requests[1].includes(`w_${width*2},h_1600,c_limit,q_95`))
      const zoomWidth = await page.locator('img').evaluate(img => img.naturalWidth)
      assert.ok(zoomWidth > dimensions.w)
      await page.getByRole('button', {name:'Ir a imagen 2', exact:true}).click()
      await settled(page, '/2/photo.jpg')
      assert.equal(requests.length, 3, 'only current zoom variant loads on navigation')
      assert.ok(requests[2].includes('q_95'))
      await page.getByRole('button', {name:'Cerrar vista ampliada', exact:true}).click()
      await settled(page, '/2/photo.jpg')
      assert.equal(requests.length, 4)
      assert.ok(requests[3].includes('q_85'))
      assert.equal(new Set(requests).size, requests.length)
    }, false, {width, height:800}, dpr))
  }
}
test('zoom 404 uses placeholder; failed placeholder ends in text', () => fixture(async (page, requests) => {
  await render(page, 1, ['/photo.jpg', '/missing.jpg'])
  await settled(page, '/photo.jpg')
  await page.locator('[title="Click para ver en pantalla completa"]').click()
  await settled(page, '/photo.jpg')
  await page.getByRole('button', {name:'Ir a imagen 2', exact:true}).click()
  await page.getByRole('img').filter({hasText:/Sin fotograf/}).waitFor()
  assert.equal(await page.locator('[role="status"]').count(), 0)
  assert.equal(requests.filter(url => url.endsWith('/missing.jpg')).length, 1)
  assert.equal(requests.filter(url => url.endsWith('/product-placeholder.svg')).length, 1)
}, true))
for (const url of ['/photo.jpg', 'https://external.invalid/photo.jpg',
  'https://res.cloudinary.com/fixture/image/upload/s--signature--/v1/photo.jpg',
  'https://res.cloudinary.com/fixture/image/upload/w_800,c_fit/v1/photo.jpg']) {
  test(`passthrough without descriptors: ${url}`, () => fixture(async page => {
    await render(page, 1, [url])
    await settled(page, '/photo.jpg')
    assert.equal(await page.locator('img').getAttribute('src'), url)
    assert.equal(await page.locator('img').getAttribute('srcset'), null)
    await page.locator('[title="Click para ver en pantalla completa"]').click()
    await settled(page, '/photo.jpg')
    assert.equal(await page.locator('img').getAttribute('src'), url)
  }))
}

test('query signatures remain untouched in both modes', () => fixture(async page => {
  const url = 'https://res.cloudinary.com/fixture/image/upload/v1/photo.jpg?signature=synthetic'
  const results = await page.evaluate(url => [false, true].map(zoom =>
    require('@/lib/cloudinary-utils').productModalImage(url, 640, 288, 2, zoom)), url)
  assert.deepEqual(results, [url, url])
}))

test('reopening starts in modal; zoom 404 recovers to local placeholder', () => fixture(async (page, requests) => {
  const urls = ['https://res.cloudinary.com/fixture/image/upload/v1/photo.jpg', '/missing.jpg']
  await render(page, 1, urls)
  await settled(page, '/photo.jpg')
  await page.locator('[title="Click para ver en pantalla completa"]').click()
  await settled(page, '/photo.jpg')
  await render(page, 1, urls, false)
  const count = requests.length
  await page.waitForTimeout(50)
  assert.equal(requests.length, count)
  await render(page, 1, urls)
  await settled(page, '/photo.jpg')
  assert.match(await page.locator('img').getAttribute('src'), /q_85/)
  await page.locator('[title="Click para ver en pantalla completa"]').click()
  await settled(page, '/photo.jpg')
  await page.getByRole('button', {name:'Ir a imagen 2', exact:true}).click()
  await settled(page, '/product-placeholder.svg')
  assert.equal(await page.locator('img').getAttribute('srcset'), null)
}))
