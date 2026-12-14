/* eslint-disable @typescript-eslint/no-require-imports */
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const { chromium } = require('@playwright/test')

// Prepared for execution only inside the approved isolated browser environment.
const modules = {}
for (const [name, file] of Object.entries({
  react: 'react/cjs/react.production.js',
  'react/jsx-runtime': 'react/cjs/react-jsx-runtime.production.js',
  'react-dom': 'react-dom/cjs/react-dom.production.js',
  'react-dom/client': 'react-dom/cjs/react-dom-client.production.js',
  scheduler: 'scheduler/cjs/scheduler.production.js',
})) modules[name] = fs.readFileSync(path.join(__dirname, '../node_modules', file), 'utf8')
for (const [name, file] of Object.entries({
  modal: 'app/components/ProductoModal.tsx',
  './Alert': 'app/components/Alert.tsx',
  '../hooks/useNativeDialog': 'app/hooks/useNativeDialog.ts',
  './Spinner': 'app/components/Spinner.tsx',
  '@/lib/cloudinary-utils': 'lib/cloudinary-utils.ts',
})) modules[name] = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText
modules['./ReservaClock'] = 'exports.default = () => null;'
modules['@/lib/session'] = 'exports.getSessionId = async () => "fixture";'
modules['@/lib/supabase/client'] = 'exports.createClient = () => ({auth:{getUser:async () => ({data:{user:null}})}});'
const script = `const sources = ${JSON.stringify(modules)}; const cache = {};
function require(name) {
  if (!Object.hasOwn(sources, name)) throw new Error('Unexpected import: ' + name);
  if (!cache[name]) { const module = {exports:{}}; cache[name] = module;
    new Function('require','module','exports',sources[name])(require,module,module.exports); }
  return cache[name].exports;
}
const React = require('react');
const root = require('react-dom/client').createRoot(document.getElementById('root'));
window.closedCount = 0;
const product = {id:1,nombre:'Prenda de prueba',precio:100,stock:1,estado:'disponible',
  descripcion:null,imagenUrl:'/photo.svg',imagenes:[
  {id:1,url:'/photo.svg',orden:0,esPrincipal:true},
  {id:2,url:'/photo.svg',orden:1,esPrincipal:false}]};
window.openModal = () => require('react-dom').flushSync(() => root.render(
  React.createElement(require('modal').default,{producto:product,isOpen:true,onClose:() => {
    window.closedCount++; root.render(null);
  }})));
document.getElementById('opener').onclick = window.openModal;`
let browser
before(async () => { browser = await chromium.launch({ channel: 'chrome', headless: true }) })
after(async () => { await browser?.close() })
async function fixture(run) {
  const context = await browser.newContext({ serviceWorkers: 'block' })
  try {
    await context.routeWebSocket('**/*', socket => socket.close())
    await context.route('**/*', route => {
      const url = new URL(route.request().url())
      if (url.href === 'http://fixture.invalid/') return route.fulfill({ contentType: 'text/html', body: `
        <style>*{box-sizing:border-box}body{margin:0}button{border:0;padding:0}
        dialog{margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent}
        .fixed{position:fixed;inset:0}.relative{position:relative}.absolute{position:absolute}
        .flex{display:flex}.items-center{align-items:center}.justify-center{justify-content:center}
        .p-4{padding:16px}.p-6{padding:24px}.w-full{width:100%}.h-full{height:100%}.h-80{height:320px}
        .max-w-2xl{max-width:672px}.bg-white{background:white}.top-4{top:16px}.right-4{right:16px}
        .z-10{z-index:10}[role=alertdialog]{z-index:70}button{min-width:24px;min-height:24px}
        </style><button id="opener">Abrir prenda</button><button id="outside">Fuera</button><div id="root"></div>` })
      if (url.pathname === '/api/carrito' && route.request().method() === 'POST') {
        return route.fulfill({ status: 409, contentType: 'application/json', body: '{"error":"No se pudo agregar"}' })
      }
      if (url.pathname.startsWith('/api/productos/')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({
        id: 1, nombre: 'Prenda de prueba', precio: 100, stock: 1, estado: 'disponible',
        descripcion: null, imagenUrl: '/photo.svg', reservaTiempo: null, imagenes: [
          { id: 1, url: '/photo.svg', orden: 0, esPrincipal: true },
          { id: 2, url: '/photo.svg', orden: 1, esPrincipal: false },
        ],
      }) })
      if (url.pathname.startsWith('/api/carrito/estado/')) return route.fulfill({ contentType: 'application/json', body: '{"enCarrito":false}' })
      if (url.pathname === '/api/carrito') return route.fulfill({ contentType: 'application/json', body: '[]' })
      if (url.pathname.startsWith('/api/')) return route.fulfill({ status: 404, body: '{}' })
      if (url.pathname === '/photo.svg') return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"/>' })
      return route.abort()
    })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('http://fixture.invalid/')
    await page.addScriptTag({ content: script })
    await page.getByRole('button', { name: 'Abrir prenda' }).click()
    await run(page)
    assert.deepEqual(errors, [])
  } finally { await context.close() }
}

test('named modal focuses close, traps Tab in both directions and restores opener/scroll', () => fixture(async page => {
  await page.getByRole('dialog', { name: 'Prenda de prueba', exact: true }).waitFor()
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Cerrar ficha de producto')
  for (const key of ['Tab', 'Shift+Tab']) for (let i = 0; i < 12; i++) {
    await page.keyboard.press(key)
    assert.equal(await page.evaluate(() => document.querySelector('dialog').contains(document.activeElement)), true)
  }
  assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('dialog').count(), 0)
  assert.equal(await page.evaluate(() => document.activeElement.id), 'opener')
  assert.equal(await page.evaluate(() => document.body.style.overflow), '')
}))

test('keyboard opens zoom; first Escape closes zoom and restores zoom trigger, second closes detail', () => fixture(async page => {
  await page.getByRole('button', { name: 'Ampliar imagen de Prenda de prueba' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('dialog', { name: 'Vista ampliada de Prenda de prueba' }).waitFor()
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Cerrar vista ampliada')
  await page.keyboard.press('Escape')
  assert.equal(await page.evaluate(() => window.closedCount), 0)
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Ampliar imagen de Prenda de prueba')
  await page.keyboard.press('Escape')
  assert.equal(await page.evaluate(() => window.closedCount), 1)
}))

test('Escape dismisses only the alert and returns focus to the cart action', () => fixture(async page => {
  await page.getByRole('button', { name: /Agregar al Carrito/ }).click()
  await page.getByRole('alertdialog', { name: 'No se pudo agregar' }).waitFor()
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'Aceptar')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.querySelector('[role=alertdialog]').contains(document.activeElement)), true)
  await page.keyboard.press('Escape')
  assert.equal(await page.getByRole('alertdialog').count(), 0)
  assert.equal(await page.evaluate(() => window.closedCount), 0)
  assert.match(await page.evaluate(() => document.activeElement.textContent), /Agregar al Carrito/)
}))
