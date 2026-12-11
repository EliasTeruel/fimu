/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const fs = require('node:fs')
const path = require('node:path')
const origin = 'http://127.0.0.1:3106'
const evidence = process.env.E06_EVIDENCE_DIR || path.resolve(__dirname, '../output/e06')
const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920]
const states = new WeakMap()
test.afterEach(async ({ page }, info) => {
  const state = states.get(page)
  if (state) save(`network-${info.title.replace(/[^a-z0-9]/gi, '-')}`, { api: state.api, blocked: state.blocked, errors: state.errors })
})
const image = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><rect width="300" height="400" fill="#ddd"/><rect x="50" y="50" width="200" height="300" fill="#555"/></svg>'
const products = Array.from({ length: 6 }, (_, i) => ({
  id: 8000 + i, nombre: i === 0 ? 'Campera vintage de invierno con nombre muy largo para comprobar truncamiento' : i === 1 ? 'NombreSinEspacios'.repeat(6) : `Prenda sintética ${i + 1}`,
  precio: i === 5 ? 999999.99 : 12500, descripcion: 'Descripción sintética para diagnóstico', stock: 1,
  estado: i >= 4 ? 'vendido' : 'disponible', imagenUrl: '/e06-image.svg',
  imagenes: Array.from({ length: 6 }, (_, j) => ({ id: j + 1, orden: j, esPrincipal: j === 0, url: `/e06-image-${j}.svg` })),
}))
function save(name, data) { fs.mkdirSync(evidence, { recursive: true }); fs.writeFileSync(path.join(evidence, name + '.json'), JSON.stringify(data, null, 2)) }
async function fixture(page, options = {}) {
  let release
  const gate = new Promise(resolve => { release = resolve })
  const state = { api: [], blocked: [], errors: [], fail: false, count: 0, ...options, release }
  states.set(page, state)
  page.on('pageerror', e => state.errors.push(e.message))
  await page.routeWebSocket('**/*', socket => process.env.E022_DEV === '1' && socket.url().startsWith('ws://127.0.0.1:3106/_next/hmr?') ? socket.connectToServer() : socket.close())
  await page.route('**/*', async route => {
    const url = new URL(route.request().url()), method = route.request().method()
    if (url.origin !== origin) { state.blocked.push(url.origin); return route.abort() }
    if (url.pathname.startsWith('/api/')) {
      state.api.push(`${method} ${url.pathname}`)
      if (url.pathname === '/api/sesion') return route.fulfill({ json: { sessionId: 'synthetic-e06' } })
      if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: state.count } })
      if (url.pathname === '/api/configuracion/categorias') return route.fulfill({ json: ['fimu', 'perchero'].map(categoria => ({ categoria, visible: true })) })
      if (url.pathname === '/api/productos/publico') {
        if (state.hold) await gate
        return route.fulfill({ status: state.fail ? 500 : 200, json: state.fail ? { error: 'Synthetic' } : { productos: state.empty ? [] : products, pagination: { page: 1, hasMore: false } } })
      }
      if (url.pathname.startsWith('/api/productos/')) return route.fulfill({ json: products[0] })
      if (url.pathname === '/api/carrito') return route.fulfill({ json: [] })
      return route.abort()
    }
    if (url.pathname.startsWith('/e06-image') || url.pathname === '/_next/image') return route.fulfill({ contentType: 'image/svg+xml', body: image })
    if (method === 'GET' && (['/', '/accesorios', '/favicon.ico'].includes(url.pathname) || url.pathname.startsWith('/_next/static/'))) return route.continue()
    state.blocked.push(url.pathname); return route.abort()
  })
  return state
}
async function loaded(page, route) {
  await page.goto(route)
  await expect(page.locator('main h3')).toHaveCount(6)
  await page.evaluate(() => document.fonts.ready)
}
async function geometry(page, skeleton = false) {
  return page.evaluate(skeleton => {
    const cards = skeleton ? [...document.querySelectorAll('main .animate-pulse')] : [...document.querySelectorAll('main h3')].map(h => h.parentElement.parentElement)
    const grid = cards[0].parentElement, css = getComputedStyle(grid)
    const rect = el => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height, right: r.right } }
    return {
      columns: css.gridTemplateColumns.split(' ').length, tracks: css.gridTemplateColumns, gap: css.gap,
      grid: rect(grid), documentWidth: document.documentElement.scrollWidth, viewport: innerWidth,
      cards: cards.map(card => {
        const title = card.querySelector('h3'), priceRow = title?.nextElementSibling
        return { box: rect(card), image: rect(card.firstElementChild), animation: getComputedStyle(card).animationName, border: getComputedStyle(card).borderWidth, padding: getComputedStyle(card.lastElementChild).padding,
          title: title && { box: rect(title), scrollWidth: title.scrollWidth, clientWidth: title.clientWidth, clamp: getComputedStyle(title).webkitLineClamp },
          priceChildren: priceRow && [...priceRow.children].map(el => ({ text: el.textContent, box: rect(el) })),
          interactiveDescendants: card.querySelectorAll('button,a,input,select,textarea,[tabindex]').length }
      }),
      loadingSemantics: document.querySelectorAll('main [role="status"], main [aria-busy="true"]').length,
      fonts: document.fonts.status,
    }
  }, skeleton)
}


for (const route of ['/', '/accesorios']) for (const width of widths) {
 test('E063 geometry '+route+' '+width, async ({page}) => {
  await page.setViewportSize({width,height:900}); const state=await fixture(page,{hold:true});
  await page.goto(route); await expect(page.locator('main .animate-pulse')).toHaveCount(6);
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>{window.e063Shifts=[];new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.e063Shifts.push({value:e.value,startTime:e.startTime})}).observe({type:'layout-shift'});});
  await page.waitForTimeout(600);
  const before=await geometry(page,true); await page.evaluate(()=>window.e063Shifts=[]);
  state.release(); await expect(page.locator('main h3')).toHaveCount(6); await page.waitForTimeout(600);
  const after=await geometry(page); const shifts=await page.evaluate(()=>window.e063Shifts);
  const deltas=after.cards.map((c,i)=>({height:c.box.height-before.cards[i].box.height,y:c.box.y-before.cards[i].box.y}));
  save('stability-'+(route==='/'?'home':'accessories')+'-'+width,{width,route,before,after,deltas,shifts,sum:shifts.reduce((n,e)=>n+e.value,0)});
  expect(state.errors).toEqual([]);
  expect(after.cards.map(c=>({width:c.box.width,image:c.image,border:c.border,padding:c.padding}))).toEqual(before.cards.map(c=>({width:c.box.width,image:c.image,border:c.border,padding:c.padding})));
  expect.soft(deltas.every(d=>Math.abs(d.height)<1 && Math.abs(d.y)<1)).toBe(true);
 });
}
for(const route of ['/','/accesorios']) test('E063 reduced motion '+route,async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});const state=await fixture(page,{hold:true});await page.goto(route);
 await expect(page.locator('main .animate-pulse')).toHaveCount(6);const data=await geometry(page,true);state.release();
 expect(data.cards.every(c=>c.animation==='none')).toBe(true);
});

for(const route of ['/','/accesorios']) test('E063 pagination retry retains products and reduced spinner '+route,async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.addInitScript(()=>{const observers=new Set();window.IntersectionObserver=class{constructor(cb){this.cb=cb}observe(target){this.target=target;observers.add(this)}disconnect(){observers.delete(this)}unobserve(){observers.delete(this)}};window.e063Intersect=()=>{for(const o of observers)o.cb([{isIntersecting:true,target:o.target}])}});
 await fixture(page);let release;let failed=true;let pending;
 await page.route('**/api/productos/publico*',async r=>{
  const p=Number(new URL(r.request().url()).searchParams.get('page')||1);
  if(p>1){pending=new Promise(resolve=>{release=resolve});await pending;}
  return r.fulfill({status:p>1&&failed?500:200,json:p>1&&failed?{error:'Synthetic'}:{productos:p===1?products:products.map(p=>({...p,id:p.id+100})),pagination:{page:p,hasMore:p===1}}});
 });
 await loaded(page,route);const initial=await geometry(page);
 await page.evaluate(()=>window.e063Intersect());await expect(page.locator('main .animate-spin')).toHaveCount(1);
 await expect(page.locator('main h3')).toHaveCount(6);
 const animation=await page.locator('main .animate-spin').evaluate(e=>getComputedStyle(e).animationName);
 release();await expect(page.getByRole('button',{name:'Reintentar productos'})).toBeVisible();
 await expect(page.locator('main h3')).toHaveCount(6);
 failed=false;await page.getByRole('button',{name:'Reintentar productos'}).click();
 await expect(page.locator('main .animate-spin')).toHaveCount(1);await expect(page.locator('main h3')).toHaveCount(6);
 const during=await geometry(page);release();await expect(page.locator('main h3')).toHaveCount(12);
 save('pagination-'+(route==='/'?'home':'accessories'),{animation,initial,during});
 expect(during.cards.map(c=>c.box)).toEqual(initial.cards.map(c=>c.box));expect(animation).toBe('none');
});
