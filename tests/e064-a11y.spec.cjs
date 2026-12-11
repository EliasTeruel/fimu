/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const AxeBuilder = require('@axe-core/playwright').default
const fs = require('node:fs')
const path = require('node:path')
const origin = 'http://127.0.0.1:3106'
const evidence = process.env.E06_EVIDENCE_DIR || path.resolve(__dirname, '../output/e06')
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
for(const route of ['/','/accesorios']) for(const width of [390,1280]) {
 test('axe '+route+' '+width,async({page})=>{
 await page.setViewportSize({width,height:900});await fixture(page);await loaded(page,route);
 if(route==='/accesorios')await expect(page.locator('header a[href="/carrito"]')).toHaveAccessibleName('Carrito');
 const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']).analyze();save('axe-'+(route==='/'?'home':'accessories')+'-'+width,result);
 expect(result.violations).toEqual([]);
 });
 for(const key of ['Enter','Space']) test('card native '+key+' '+route+' '+width,async({page})=>{
 await page.setViewportSize({width,height:900});await fixture(page);await loaded(page,route);
 const card=page.locator('main h3').first().locator('../..');const button=card.getByRole('button');
 expect(await button.count()).toBe(1);await expect(button).toHaveAccessibleName(new RegExp(products[0].nombre));
 let reached=false;for(let i=0;i<30;i++){await page.keyboard.press('Tab');if(await button.evaluate(e=>e===document.activeElement)){reached=true;break}}
 expect(reached).toBe(true);const focus=await button.evaluate(e=>({visible:e.matches(':focus-visible'),outline:getComputedStyle(e).outlineWidth,shadow:getComputedStyle(e).boxShadow}));save('focus-'+key+'-'+route.replaceAll('/','')+'-'+width,focus);
 expect(focus.visible).toBe(true);expect(focus.outline!=='0px'||focus.shadow!=='none').toBe(true);
 expect(await card.locator('button button,button a,a button,[tabindex="1"]').count()).toBe(0);
 await page.keyboard.press(key);await expect(page.getByRole('button',{name:'Agregar al Carrito'})).toBeVisible();
 });
 test('loading and retry '+route+' '+width,async({page})=>{
 await page.setViewportSize({width,height:900});const state=await fixture(page,{hold:true,fail:true});await page.goto(route);
 await expect(page.locator('main .animate-pulse')).toHaveCount(6);
 expect.soft(await page.locator('main [role="status"]').count()).toBe(1);
 expect.soft(await page.locator('main .animate-pulse[aria-hidden="true"]').count()).toBe(6);
 state.release();await expect(page.locator('main [role="alert"]')).toContainText('No se pudieron cargar');
 const retry=page.getByRole('button',{name:'Reintentar productos'});const box=await retry.boundingBox();expect.soft(box.height).toBeGreaterThanOrEqual(24);
 state.fail=false;await retry.focus();await page.keyboard.press('Enter');await expect(page.locator('main h3')).toHaveCount(6);
 });
}
for(const count of [0,1,2])test('cart name count '+count,async({page})=>{
 await fixture(page,{count});await loaded(page,'/');const cart=page.locator('header a[href="/carrito"]');
 await expect(cart).toHaveAccessibleName(count===0?'Carrito, vac\u00edo':('Carrito, '+count+' '+(count===1?'producto':'productos')));
 await cart.focus();expect(await cart.evaluate(e=>e.matches(':focus-visible'))).toBe(true);
 const box=await cart.boundingBox();expect(box.height).toBeGreaterThanOrEqual(24);expect(box.width).toBeGreaterThanOrEqual(24);
 let target;await page.route('**/carrito',r=>{target=r.request().url();return r.fulfill({contentType:'text/html',body:'<main>Carrito simulado</main>'})});await page.keyboard.press('Enter');await expect.poll(()=>target).toContain('/carrito');
});

for(const route of ['/','/accesorios']) for(const touch of [false,true])test('pointer '+route+' touch='+touch,async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:touch,serviceWorkers:'block'});const page=await context.newPage();await fixture(page);await loaded(page,route);
 const card=page.locator('main h3').first().locator('../..');const target=card.getByRole('button');
 await expect(card.locator('img')).toHaveAttribute('alt',products[0].nombre);
 if(touch)await target.tap();else await target.click();await expect(page.getByRole('button',{name:'Agregar al Carrito'})).toBeVisible();await context.close();
});
test('hover contrast and category keyboard',async({page})=>{
 await fixture(page);await loaded(page,'/');const category=page.getByRole('button',{name:/VER PERCHERO/});await category.hover();
 let result=await new AxeBuilder({page}).withRules(['color-contrast']).analyze();save('hover-category',result);expect(result.violations).toEqual([]);
 await page.locator('main h3').nth(4).locator('../..').hover();await page.waitForTimeout(350);
 result=await new AxeBuilder({page}).withRules(['color-contrast']).analyze();save('hover-card',result);expect(result.violations).toEqual([]);
 await category.focus();await page.keyboard.press('Enter');await expect(page.getByRole('button',{name:/VER COLE/})).toBeVisible();
});

for(const route of ['/','/accesorios'])for(const width of [390,1280])test('computed contrast '+route+' '+width,async({page})=>{
 await page.setViewportSize({width,height:900});await fixture(page);await loaded(page,route);
 const measurements=[];
 for(const hover of [false,true]){
  if(hover){await page.locator('main h3').nth(4).locator('../..').hover();await page.waitForTimeout(350)}
  const samples=await page.evaluate(()=>{
   const rgb=s=>s.match(/[\d.]+/g).slice(0,3).map(Number);
   const luminance=rgb=>rgb.map(v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0);
   return [...document.querySelectorAll('main h3,main .product-price-slot > span')].map(e=>{
    const card=e.closest('.overflow-hidden'),style=getComputedStyle(e),alpha=Number(getComputedStyle(card).opacity);
    let bg=e;while(getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)')bg=bg.parentElement;
    const back=rgb(getComputedStyle(bg).backgroundColor),front=rgb(style.color),canvas=rgb(getComputedStyle(document.body).backgroundColor);
    const composite=c=>c.map((v,i)=>alpha*v+(1-alpha)*canvas[i]);const a=luminance(composite(front)),b=luminance(composite(back));
    return{text:e.textContent,color:style.color,background:getComputedStyle(bg).backgroundColor,opacity:alpha,canvas,ratio:(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)};
   });
  });
  measurements.push({hover,samples});for(const sample of samples){expect(sample.canvas).toEqual([255,255,255]);expect(sample.ratio).toBeGreaterThanOrEqual(4.5)}
 }
 save('computed-contrast-'+(route==='/'?'home':'accessories')+'-'+width,measurements);
});
