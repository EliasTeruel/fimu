/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs'), http = require('node:http'), assert = require('node:assert/strict')
const { chromium } = require('playwright')
const origin = 'http://127.0.0.1:3106'
const user = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'fixture@example.invalid', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
const imageUrl = origin + '/fixture.png'
const product = { id: 91001, nombre: 'Existing fixture', descripcion: 'Synthetic', precio: 100, stock: 1, imagenUrl: null, categoria: 'fimu', imagenes: [{ id: 1, url: imageUrl, orden: 0, esPrincipal: true }] }
const auth = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }); res.end(JSON.stringify(user)) })
const chunks = require('../e04/chunks.cjs')('/work/.next/static/chunks').map(chunk => ({ ...chunk,
  editor: chunk.sources.some(s => s.includes('components/ImageEditor.tsx')),
  crop: chunk.sources.some(s => s.includes('react-image-crop')),
  config: chunk.sources.some(s => s.includes('components/ReservaConfig.tsx')),
}))
const editorFiles = chunks.filter(c => c.config || c.temporal).map(c => c.file)
const fault = { delay: 0, fail: false, hits: 0 }
const samples = [], checks = []
let fixturePng
async function setup(browser, width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block' })
  const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')
  const exp = Math.floor(Date.now() / 1000) + 3600
  const token = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ sub: user.id, exp, aud: 'authenticated' })}.synthetic`
  await context.addCookies([{ name: 'sb-127-auth-token', value: 'base64-' + encode({ access_token: token, refresh_token: 'synthetic', token_type: 'bearer', expires_in: 3600, expires_at: exp, user }), url: origin }])
  const page = await context.newPage(), state = { errors: [], saves: [], edited: 0, unknown: [], policyReads: 0 }
  page.on('pageerror', error => state.errors.push(error.message))
  await page.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url())
    if (editorFiles.some(file => url.pathname.endsWith('/' + file)) && (fault.delay || fault.fail)) {
      fault.hits++
      if (fault.delay) await new Promise(resolve => setTimeout(resolve, fault.delay))
      if (fault.fail) return route.fulfill({ status: 503, body: 'Synthetic chunk failure' })
    }
    if (url.origin === 'http://127.0.0.1:3109') return route.fulfill({ json: user })
    if (url.hostname === 'upload-widget.cloudinary.com') return route.fulfill({ contentType: 'application/javascript', body: 'window.cloudinary={createUploadWidget:()=>({open(){},close(){},destroy(){return Promise.resolve()}})};' })
    if (url.hostname === 'api.cloudinary.com') { state.edited++; return route.fulfill({ json: { secure_url: imageUrl.replace('fixture', 'edited') } }) }
    if (url.origin !== origin) { state.unknown.push(url.href); return route.abort() }
    if (['/fixture.png', '/edited.png', '/_next/image'].includes(url.pathname)) return route.fulfill({ contentType: 'image/png', body: fixturePng })
    if (!url.pathname.startsWith('/api/')) return route.continue()
    if (url.pathname === '/api/usuarios') return route.fulfill({ json: { id: 7, isAdmin: true } })
    if (url.pathname === '/api/sesion') return route.fulfill({ json: { sessionId: 'synthetic-e041' } })
    if (url.pathname === '/api/carrito/count') return route.fulfill({ json: { count: 0 } })
    if (url.pathname === '/api/configuracion/categorias') return route.fulfill({ json: [] })
    if (url.pathname === '/api/configuracion/reservas') {
      if (request.method() === 'PUT') {
        state.saves.push(request.postDataJSON());
        if (fault.saveFail) return route.fulfill({status: 409, json: {error: 'Conflicto de prueba'}});
        return route.fulfill({json: {...request.postDataJSON(), revision: 2}});
      }
      state.policyReads++;
      if (fault.readFail) return route.fulfill({status: 503, json: {error: 'Lectura de prueba fallida'}});
      return route.fulfill({json: {duracionMinutos:30, pausaAutomaticaHabilitada:true, pausaDesdeMinuto:1380, pausaHastaMinuto:600, zonaHoraria:'America/Argentina/Buenos_Aires', revision:1, algoritmo:2}});
    }
    if (url.pathname.startsWith('/api/productos')) {
      if (request.method() !== 'GET') { state.saves.push(request.postDataJSON()); return route.fulfill({ json: { id: 91001 } }) }
      return route.fulfill({ json: url.pathname === '/api/productos' ? [product] : product })
    }
    state.unknown.push(url.pathname); return route.abort()
  })
  return { context, page, state }
}
async function open(page) {
  await page.getByRole('button', {name: /^⚙️ Configuración$/}).click();
  await page.getByLabel('Duración', {exact:true}).waitFor();
}
const resources = page => page.evaluate(() => performance.getEntriesByType('resource').filter(r => new URL(r.name).pathname.endsWith('.js')).map(r => ({url:r.name, encoded:r.encodedBodySize, decoded:r.decodedBodySize})));
async function measure(browser,width,iteration) {
  const {context,page,state}=await setup(browser,width);
  await page.goto(origin+'/admin'); await page.getByText('Existing fixture',{exact:true}).waitFor();
  await page.waitForTimeout(1200);
  const initial=await resources(page);
  assert.equal(state.policyReads,0);
  await page.evaluate(()=>{window.configStart=performance.now()});
  await open(page);
  const openMs=await page.evaluate(()=>performance.now()-window.configStart);
  assert.equal(state.policyReads,1);
  samples.push({width,iteration,initial,after:await resources(page),openMs});
  assert.deepEqual(state.errors,[]); assert.deepEqual(state.unknown,[]);
  await context.close();
}
async function functional(browser) {
  if(process.env.VARIANT==='after') {
    fault.delay=1500;
    const slow=await setup(browser,390);
    await slow.page.goto(origin+'/admin');
    const toggle=slow.page.getByRole('button',{name:/⚙️ .*configuración/i});
    await toggle.click();
    await slow.page.getByRole('status').filter({hasText:'Cargando configuración de reservas'}).waitFor();
    await slow.page.screenshot({path:'/evidence/loading.png'});
    await toggle.click(); await slow.page.waitForTimeout(1800);
    assert.equal(slow.state.policyReads,0);
    assert.equal(await slow.page.getByLabel('Duración',{exact:true}).count(),0);
    assert.ok(await toggle.evaluate(el=>el===document.activeElement));
    fault.delay=0; await open(slow.page);
    assert.equal(slow.state.policyReads,1);
    await slow.context.close(); checks.push('close during download, no late mount/request, focus retained, reopen');
    fault.fail=true;
    const retry=await setup(browser,390);
    await retry.page.goto(origin+'/admin');
    await retry.page.getByRole('button',{name:/⚙️ .*configuración/i}).click();
    await retry.page.getByRole('alert').filter({hasText:'No pudimos cargar'}).waitFor();
    assert.equal(retry.state.policyReads,0);
    await retry.page.screenshot({path:'/evidence/error.png'});
    fault.fail=false;
    await retry.page.getByRole('button',{name:'Reintentar carga'}).click();
    await retry.page.getByLabel('Duración',{exact:true}).waitFor();
    assert.ok(await retry.page.getByRole('group',{name:'Reservas y horarios'}).evaluate(el=>el===document.activeElement));
    assert.ok(fault.hits>0);
    await retry.context.close(); checks.push('chunk failure, successful retry, focus survives replacement');
  }
  const {context,page,state}=await setup(browser);
  fault.readFail=true;
  await page.goto(origin+'/admin'); await page.getByRole('button',{name:/⚙️ .*configuración/i}).click();
  await page.getByRole('alert').filter({hasText:'Lectura de prueba fallida'}).waitFor();
  fault.readFail=false;
  await page.getByRole('button',{name:'Recargar valores vigentes'}).click();
  const duration=page.getByLabel('Duración',{exact:true}); await duration.waitFor();
  await duration.fill('45'); fault.saveFail=true;
  await page.getByRole('button',{name:'Guardar reservas y horarios'}).click();
  await page.getByRole('alert').filter({hasText:'Conflicto de prueba'}).waitFor();
  assert.equal(await duration.inputValue(),'45'); fault.saveFail=false;
  await page.getByRole('button',{name:'Guardar reservas y horarios'}).click();
  await page.getByRole('status').filter({hasText:'Configuración guardada'}).waitFor();
  assert.equal(state.saves.length,2); assert.equal(state.saves[1].duracionMinutos,45);
  await duration.fill('60'); await page.getByRole('button',{name:'Descartar cambios'}).click();
  assert.equal(await duration.inputValue(),'45');
  assert.deepEqual(state.errors,[]); assert.deepEqual(state.unknown,[]);
  await page.screenshot({path:'/evidence/saved.png'}); await context.close();
  checks.push('GET failure/reload, PUT conflict retains draft, save and discard');
}
async function main() {
  fixturePng=await require('sharp')({create:{width:200,height:200,channels:3,background:'#ffffff'}}).png().toBuffer();
  await new Promise(resolve=>auth.listen(3109,'127.0.0.1',resolve));
  const browser=await chromium.launch();
  try {
    fs.writeFileSync('/evidence/chunks.json',JSON.stringify(chunks,null,2));
    for(const width of [390,1280]) for(let i=1;i<=3;i++) {
      await measure(browser,width,i);
      fs.writeFileSync('/evidence/samples.json',JSON.stringify(samples,null,2));
    }
    await functional(browser);
    fs.writeFileSync('/evidence/checks.json',JSON.stringify(checks,null,2));
    console.log(`${samples.length} samples; ${checks.join('; ')}`);
  } finally {await browser.close(); await new Promise(resolve=>auth.close(resolve));}
}
main().catch(error=>{console.error(error);process.exitCode=1});
