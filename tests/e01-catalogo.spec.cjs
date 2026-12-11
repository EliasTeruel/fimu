/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const origin = process.env.E01_ORIGIN || 'http://127.0.0.1:3102'
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
const product = (category, n) => ({ id: (category === 'fimu' ? 100 : category === 'perchero' ? 200 : 300) + n, nombre: `${category} fixture ${n}`, descripcion: 'Synthetic', precio: 100, stock: 1, estado: 'disponible', imagenUrl: '/file.svg', imagenes: [] })

async function setup(page, options = {}) {
  await page.routeWebSocket('**/*', socket => process.env.E022_DEV === '1' && socket.url().startsWith('ws://127.0.0.1:3106/_next/hmr?') ? socket.connectToServer() : socket.close())
  const state = { requests: [], countCalls: 0, categoryFailure: false, pageFailure: false, initialFailure: false, delays: {}, errors: [], ...options }
  page.on('pageerror', e => state.errors.push(e.message))
  // Exercise even a transport that resolves after abort, so generation cleanup is tested too.
  await page.addInitScript(manualObserver => {
    const original = window.fetch.bind(window)
    window.fetch = (url, init) => original(url, String(url).includes('/api/productos/publico') ? { ...init, signal: undefined } : init)
    if (!manualObserver) return
    const observers = new Set()
    window.IntersectionObserver = class {
      constructor(callback) { this.callback = callback }
      observe(target) { this.target = target; observers.add(this) }
      unobserve() { observers.delete(this) }
      disconnect() { observers.delete(this) }
      takeRecords() { return [] }
    }
    window.intersectCatalog = () => { for (const observer of [...observers]) observer.callback([{ isIntersecting: true, target: observer.target }]) }
  }, !state.nativeObserver)
  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (url.origin !== origin) return route.abort()
    if (url.pathname === '/_next/image') return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"/>' })
    if (!url.pathname.startsWith('/api/')) return route.continue()
    if (url.pathname === '/api/sesion') {
      if (state.sessionDelay) await pause(state.sessionDelay)
      return route.fulfill({ status: state.sessionFailure ? 500 : 200, json: { sessionId: 'synthetic-guest' } })
    }
    if (url.pathname === '/api/carrito/count') {
      state.countCalls++
      if (state.countDelay) await pause(state.countDelay)
      if (state.countFailure === 'network') return route.abort('failed')
      return route.fulfill({ status: state.countFailure ? 500 : 200, json: { count: 0 } })
    }
    if (url.pathname === '/api/configuracion/categorias') {
      if (state.roundTrip) await pause(state.roundTrip);
      const categories = state.emptyCategories ? [] : (state.categories || ['fimu', 'perchero']).map(categoria => ({ categoria, nombreMostrar: categoria, visible: true }));
      if (state.bootstrap && url.searchParams.get('incluirProductos') === '1' && categories.length) {
        const first = categories.find(c => c.categoria === 'fimu') || categories[0];
        first.primeraPagina = { productos: state.seedEmpty ? [] : [product(first.categoria, 1)], pagination: {page:1, hasMore: !state.singlePage && !state.seedEmpty} };
      }
      return route.fulfill({status:state.categoryFailure ? 500 : 200,json:categories});
    }
    if (url.pathname === '/api/productos/publico') {
      if (state.roundTrip) await pause(state.roundTrip)
      const category = url.searchParams.get('categoria'), n = Number(url.searchParams.get('page'))
      state.requests.push({ category, page: n })
      const fail = n === 1 ? state.initialFailure : state.pageFailure
      const delay = state.delays[`${category}:${n}`] || 0
      if (delay) await pause(delay)
      return route.fulfill({ status: fail ? 500 : 200, json: fail ? { error: 'Synthetic' } : { productos: [product(category, n)], pagination: { page: n, hasMore: n < 3 && !state.singlePage } } })
    }
    return route.abort()
  })
  return state
}
const card = (page, category, n = 1) => page.getByRole('heading', { name: `${category} fixture ${n}`, exact: true })
const intersect = page => page.evaluate(() => window.intersectCatalog())

for (const path of ['/', '/accesorios']) {
  const category = path === '/' ? 'fimu' : 'accesorios'
  test(`${path}: session failure does not block public page 1`, async ({ page }) => {
    await setup(page, { sessionFailure: true }); await page.goto(path)
    await expect(card(page, category)).toBeVisible()
  })
  test(`${path}: page 2 failure stops automatic retries and explicit retry appends once`, async ({ page }) => {
    const state = await setup(page, { pageFailure: true }); await page.goto(path)
    await expect(card(page, category)).toBeVisible(); await intersect(page)
    await expect.poll(() => state.requests.filter(r => r.page === 2).length).toBe(1)
    await expect(page.getByRole('button', { name: 'Reintentar productos' })).toBeVisible()
    for (let i = 0; i < 5; i++) { await intersect(page); await pause(50) }
    expect(state.requests.filter(r => r.page === 2)).toHaveLength(1)
    state.pageFailure = false
    await page.getByRole('button', { name: 'Reintentar productos' }).click()
    await expect(card(page, category, 2)).toHaveCount(1)
    expect(state.requests.filter(r => r.page === 2)).toHaveLength(2)
    await intersect(page); await expect(card(page, category, 3)).toHaveCount(1)
    await intersect(page); await pause(100)
    expect(state.requests.filter(r => r.page === 3)).toHaveLength(1)
  })
  test(`${path}: observer cannot skip initial loading or duplicate successful page`, async ({ page }) => {
    const state = await setup(page, { delays: { [`${category}:1`]: 800, [`${category}:2`]: 300 } }); await page.goto(path)
    await expect.poll(() => state.requests.length).toBeGreaterThan(0)
    await intersect(page); await pause(100)
    expect(state.requests.some(r => r.page === 2)).toBe(false)
    await expect(card(page, category)).toBeVisible()
    await page.evaluate(() => { window.intersectCatalog(); window.intersectCatalog(); window.intersectCatalog() })
    await expect(card(page, category, 2)).toHaveCount(1)
    expect(state.requests.filter(r => r.page === 2)).toHaveLength(1)
  })
  test(`${path}: initial error is distinct from empty and can retry`, async ({ page }) => {
    const state = await setup(page, { initialFailure: true }); await page.goto(path)
    await expect(page.getByRole('button', { name: 'Reintentar productos' })).toBeVisible()
    await intersect(page); expect(state.requests.every(r => r.page === 1)).toBe(true)
    state.initialFailure = false; await page.getByRole('button', { name: 'Reintentar productos' }).click()
    await expect(card(page, category)).toBeVisible()
  })
}
for (const failure of ['network', 'http']) test(`counter ${failure} failure does not discard products`, async ({ page }) => {
  await setup(page, { countFailure: failure }); await page.goto('/'); await expect(card(page, 'fimu')).toBeVisible()
})
test('pending session and counter do not delay public products', async ({ page }) => {
  await setup(page, { sessionDelay: 8000, countDelay: 8000 }); await page.goto('/')
  await expect(card(page, 'fimu')).toBeVisible({ timeout: 3000 })
})
test('late category response cannot overwrite latest selection, resets page and error', async ({ page }) => {
  const state = await setup(page, { pageFailure: true }); await page.goto('/')
  await expect(card(page, 'fimu')).toBeVisible(); await intersect(page)
  await expect.poll(() => state.requests.some(r => r.page === 2)).toBe(true)
  state.delays['perchero:1'] = 900
  await page.getByRole('button', { name: 'VER PERCHERO' }).click()
  await expect.poll(() => state.requests.some(r => r.category === 'perchero')).toBe(true)
  await page.getByRole('button', { name: 'VER COLECCIÓN FIMU' }).click()
  await expect(card(page, 'fimu')).toBeVisible(); await pause(1100)
  await expect(card(page, 'fimu')).toBeVisible(); await expect(card(page, 'perchero')).toHaveCount(0)
  expect(state.requests.filter(r => r.category === 'perchero').every(r => r.page === 1)).toBe(true)
  expect(state.countCalls).toBe(1)
  state.pageFailure = false; await intersect(page); await expect(card(page, 'fimu', 2)).toHaveCount(1)
})
test('three categories across routes retain current results', async ({ page }) => {
  const state = await setup(page); await page.goto('/'); await expect(card(page, 'fimu')).toBeVisible()
  await page.getByRole('button', { name: 'VER PERCHERO' }).click(); await expect(card(page, 'perchero')).toBeVisible()
  await page.goto('/accesorios'); await expect(card(page, 'accesorios')).toBeVisible()
  expect(new Set(state.requests.map(r => r.category))).toEqual(new Set(['fimu', 'perchero', 'accesorios']))
})
test('unmount discards delayed response and remount starts clean', async ({ page }) => {
  const state = await setup(page, { delays: { 'fimu:1': 900 } }); await page.goto('/e01-test')
  await expect.poll(() => state.requests.length).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Toggle catalog' }).click()
  await pause(1100); await expect(card(page, 'fimu')).toHaveCount(0)
  const count = state.requests.length; await intersect(page); expect(state.requests).toHaveLength(count)
  state.delays = {}; await page.getByRole('button', { name: 'Toggle catalog' }).click()
  await expect(card(page, 'fimu')).toHaveCount(1); expect(state.errors).toEqual([])
})
test('categories failure is recoverable and does not become maintenance', async ({ page }) => {
  const state = await setup(page, { categoryFailure: true }); await page.goto('/')
  await expect(page.getByRole('button', { name: 'Reintentar categorías' })).toBeVisible()
  state.categoryFailure = false; await page.getByRole('button', { name: 'Reintentar categorías' }).click()
  await expect(page.getByRole('button', { name: 'VER PERCHERO' })).toBeVisible()
  await expect(card(page, 'fimu')).toBeVisible()
})

test('pending counter alone does not delay products', async ({ page }) => {
  const state = await setup(page, { countDelay: 8000 }); await page.goto('/')
  await expect.poll(() => state.countCalls).toBe(1)
  await expect(card(page, 'fimu')).toBeVisible({ timeout: 3000 })
})
test('native observer stops after page 2 HTTP 500', async ({ page }) => {
  const state = await setup(page, { nativeObserver: true, pageFailure: true }); await page.goto('/')
  await expect(card(page, 'fimu')).toBeVisible()
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect.poll(() => state.requests.filter(r => r.page === 2).length).toBeGreaterThan(0)
  await pause(350)
  expect(state.requests.filter(r => r.page === 2)).toHaveLength(1)
  await expect(page.getByRole('button', { name: 'Reintentar productos' })).toBeVisible()
})
test('late pagination failure cannot poison a new category', async ({ page }) => {
  const state = await setup(page, { pageFailure: true, delays: { 'fimu:2': 900 } }); await page.goto('/')
  await expect(card(page, 'fimu')).toBeVisible(); await intersect(page)
  await expect.poll(() => state.requests.some(r => r.page === 2)).toBe(true)
  state.pageFailure = false
  await page.getByRole('button', { name: 'VER PERCHERO' }).click()
  await expect(card(page, 'perchero')).toBeVisible(); await pause(1100)
  await expect(page.getByRole('button', { name: 'Reintentar productos' })).toHaveCount(0)
  await intersect(page); await expect(card(page, 'perchero', 2)).toHaveCount(1)
  await expect(card(page, 'fimu', 2)).toHaveCount(0)
})
test('hidden default category is not requested or rendered', async ({ page }) => {
  const state = await setup(page, { categories: ['perchero'] }); await page.goto('/')
  await expect(card(page, 'perchero')).toBeVisible()
  expect(state.requests.every(r => r.category === 'perchero')).toBe(true)
  await expect(card(page, 'fimu')).toHaveCount(0)
})
test('zero visible categories keeps maintenance and makes no product requests', async ({ page }) => {
  const state = await setup(page, { emptyCategories: true }); await page.goto('/')
  await expect(page.getByText('No hay productos disponibles aún.')).toHaveCount(0)
  await expect(page.locator('main')).toContainText('Estamos')
  await pause(200); expect(state.requests).toHaveLength(0)
})

test('three rapid configured categories keep only the last response', async ({ page }) => {
  const state = await setup(page, { categories: ['fimu', 'perchero', 'accesorios'], delays: { 'fimu:1': 1200, 'perchero:1': 900 } })
  await page.goto('/')
  await expect.poll(() => state.requests.some(r => r.category === 'fimu')).toBe(true)
  // Existing UI labels all non-Fimu alternatives PERCHERO; use their configured order.
  await page.getByRole('button', { name: 'VER PERCHERO' }).first().click()
  await expect.poll(() => state.requests.some(r => r.category === 'perchero')).toBe(true)
  await page.getByRole('button', { name: 'VER PERCHERO' }).click()
  await expect(card(page, 'accesorios')).toBeVisible()
  await pause(1400)
  await expect(card(page, 'accesorios')).toHaveCount(1)
  await expect(card(page, 'fimu')).toHaveCount(0)
  await expect(card(page, 'perchero')).toHaveCount(0)
})
test('late successful page 2 cannot append to a different category', async ({ page }) => {
  const state = await setup(page, { delays: { 'fimu:2': 900 } }); await page.goto('/')
  await expect(card(page, 'fimu')).toBeVisible(); await intersect(page)
  await expect.poll(() => state.requests.some(r => r.page === 2)).toBe(true)
  await page.getByRole('button', { name: 'VER PERCHERO' }).click()
  await expect(card(page, 'perchero')).toBeVisible(); await pause(1100)
  await expect(card(page, 'fimu', 2)).toHaveCount(0)
  await intersect(page); await expect(card(page, 'perchero', 2)).toHaveCount(1)
})

test('bootstrap consumes page one once and pagination starts at page two', async ({page}) => {
  const state=await setup(page,{bootstrap:true}); await page.goto('/');
  await expect(card(page,'fimu')).toBeVisible(); expect(state.requests).toHaveLength(0);
  await intersect(page); await expect(card(page,'fimu',2)).toBeVisible();
  expect(state.requests).toEqual([{category:'fimu',page:2}]);
  await page.getByRole('button',{name:'VER PERCHERO'}).click(); await expect(card(page,'perchero')).toBeVisible();
  await page.getByRole('button',{name:'VER COLECCIÓN FIMU'}).click(); await expect(card(page,'fimu')).toBeVisible();
  expect(state.requests.filter(r=>r.category==='fimu'&&r.page===1)).toHaveLength(1);
  expect(state.errors).toEqual([]);
});
test('bootstrap honors hidden default and empty first page', async ({page})=>{
  const state=await setup(page,{bootstrap:true,categories:['perchero'],seedEmpty:true});await page.goto('/');
  await expect(page.getByText('No hay productos disponibles aún.')).toBeVisible();
  await intersect(page);expect(state.requests).toHaveLength(0);expect(state.errors).toEqual([]);
});
test('bootstrap page two failure retries same page without losing first page', async ({page})=>{
  const state=await setup(page,{bootstrap:true,pageFailure:true});await page.goto('/');
  await expect(card(page,'fimu')).toBeVisible();await intersect(page);
  await expect(page.getByRole('button',{name:'Reintentar productos'})).toBeVisible();
  await expect(card(page,'fimu')).toBeVisible();state.pageFailure=false;
  await page.getByRole('button',{name:'Reintentar productos'}).click();
  await expect(card(page,'fimu',2)).toHaveCount(1);
  expect(state.requests.map(r=>r.page)).toEqual([2,2]);
});
test('bootstrap removes a sequential round trip under controlled latency', async ({browser})=>{
  const fs=require('node:fs');const samples=[];
  for(let i=0;i<3;i++)for(const bootstrap of [false,true]){
    const context=await browser.newContext();const page=await context.newPage();
    let started=0;page.on('request',r=>{if(r.url().includes('/api/configuracion/categorias'))started=performance.now()});
    const state=await setup(page,{bootstrap,roundTrip:250,singlePage:true});
    await page.goto(origin+'/');await expect(card(page,'fimu')).toBeVisible();
    samples.push({bootstrap,ms:performance.now()-started,productRequests:state.requests.length});
    expect(state.requests.length).toBe(bootstrap?0:1);await context.close();
  }
  const median=values=>values.sort((a,b)=>a-b)[1];
  const before=median(samples.filter(s=>!s.bootstrap).map(s=>s.ms));
  const after=median(samples.filter(s=>s.bootstrap).map(s=>s.ms));
  fs.writeFileSync('/evidence/latency.json',JSON.stringify({simulatedRoundTripMs:250,samples,before,after,savedMs:before-after},null,2));
  expect(before-after).toBeGreaterThan(150);
});
