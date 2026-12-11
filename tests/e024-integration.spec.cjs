/* eslint-disable @typescript-eslint/no-require-imports */
const { test, expect } = require('@playwright/test')
const sharp = require('sharp')
const fs = require('node:fs')
const path = require('node:path')
const origin = 'http://127.0.0.1:3106'
const out = process.env.E024_EVIDENCE_DIR || path.resolve(__dirname, '../output/e024')
const sources = new Map(), variants = new Map()
async function source(id) {
  if (!sources.has(id)) {
    const [width, height] = [[1600,1600],[1200,1800],[2000,1000]][id]
    const pixels = Buffer.alloc(width * height * 4)
    let seed = 12345
    for (let y=0;y<height;y++) for(let x=0;x<width;x++) {
      seed = (Math.imul(seed,1664525)+1013904223) >>> 0
      const i=(y*width+x)*4, noise=(seed>>>24)%45
      pixels[i]=60+noise+Math.round(70*x/width)
      pixels[i+1]=80+noise+Math.round(60*y/height)
      pixels[i+2]=100+noise+Math.round(30*Math.sin(x/15)*Math.sin(y/15))
      pixels[i+3]=id===2 && (x<width/8 || y<height/8) ? 0 : 255
    }
    sources.set(id,{pixels,width,height})
  }
  return sources.get(id)
}
async function raster(url) {
  if (!variants.has(url.href)) {
    const id=Number(url.pathname.match(/photo-(\d)/)[1]), s=await source(id)
    const width=Number(url.pathname.match(/w_(\d+)/)?.[1]), height=Number(url.pathname.match(/h_(\d+)/)?.[1])
    const quality=Number(url.pathname.match(/q_(\d+)/)?.[1] || 80)
    let pipeline=sharp(s.pixels,{raw:{width:s.width,height:s.height,channels:4}})
    if(width) pipeline=pipeline.resize({width,height:height||undefined,fit:'inside',withoutEnlargement:!!height})
    const body=await pipeline.webp({quality}).toBuffer(), metadata=await sharp(body).metadata()
    variants.set(url.href,{body,width:metadata.width,height:metadata.height,quality})
  }
  return variants.get(url.href)
}
for (const width of [390,768,1280]) for(const dpr of [1,2]) test(`Next integration ${width} DPR${dpr}`,async({browser})=>{
  const context=await browser.newContext({viewport:{width,height:800},deviceScaleFactor:dpr,serviceWorkers:'block'})
  const page=await context.newPage(), requests=[],errors=[],blocked=[], measurements={}
  let phase='initial', scenario='valid'
  const url=id=>`https://res.cloudinary.com/e024-synthetic/image/upload/v1/photo-${id}.png`
  const product=()=>({id:9240,nombre:'Fixture E024',precio:100,stock:1,estado:'disponible',descripcion:'Synthetic',imagenUrl:scenario==='missing'?null:url(0),imagenes:scenario==='missing'?[]:[0,1,2].map(id=>({id,orden:id,esPrincipal:id===0,url:url(id)}))})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error' && /hydrat|Minified React/i.test(m.text()))errors.push(m.text())})
  await context.routeWebSocket('**/*',s=>s.close())
  await context.route('**/*',async route=>{
    const u=new URL(route.request().url())
    if(u.hostname==='res.cloudinary.com' && u.pathname.startsWith('/e024-synthetic/')) {
      const bad=scenario==='broken'||scenario==='terminal'
      const r=bad?{body:Buffer.from('fixture 404')}:await raster(u)
      requests.push({phase,url:u.href,status:bad?404:200,bytes:r.body.length,width:r.width,height:r.height,quality:r.quality})
      return route.fulfill({status:bad?404:200,contentType:bad?'text/plain':'image/webp',body:r.body,headers:{'Timing-Allow-Origin':'*'}})
    }
    if(u.origin!==origin){blocked.push(u.origin);return route.abort()}
    if(u.pathname.startsWith('/api/')) {
      const data=u.pathname==='/api/sesion'?{sessionId:'synthetic-e024'}:u.pathname==='/api/carrito/count'?{count:0}:u.pathname==='/api/carrito'?[]:u.pathname==='/api/configuracion/categorias'?[{categoria:'fimu',visible:true}]:u.pathname==='/api/productos/publico'?{productos:[product()],pagination:{page:1,hasMore:false}}:u.pathname==='/api/productos/9240'?product():null
      if(data!==null)return route.fulfill({json:data})
      blocked.push(u.pathname);return route.abort()
    }
    if(u.pathname==='/product-placeholder.svg' && scenario==='terminal')return route.fulfill({status:404,body:''})
    if(route.request().method()==='GET' && (['/','/favicon.ico','/product-placeholder.svg'].includes(u.pathname)||u.pathname.startsWith('/_next/static/')))return route.continue()
    if(!['/carrito','/como-comprar','/preguntas-frecuentes','/login'].includes(u.pathname))blocked.push(u.pathname)
    return route.abort()
  })
  const modal=()=>page.locator('.fixed img').last()
  async function loaded(img) {await expect.poll(()=>img.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true)}
  async function snapshot(name) {
    await page.waitForTimeout(200)
    measurements[name]=await page.evaluate(()=>({images:[...document.images].map(i=>({src:i.currentSrc,natural:[i.naturalWidth,i.naturalHeight],box:[i.clientWidth,i.clientHeight],alt:i.alt})),preloads:[...document.querySelectorAll('link[rel=preload][as=image]')].map(x=>x.href),resources:performance.getEntriesByType('resource').map(r=>({url:r.name,transferSize:r.transferSize,encodedBodySize:r.encodedBodySize}))}))
  }
  try {
    await page.goto(origin);await loaded(page.locator('main img'))
    const slot=width===390?171:width===768?(width-80)/3:292
    const candidate=[192,256,320,384,480,640,768].find(w=>w>=slot*dpr)
    const card = await page.locator('main img').evaluate(i => {
      const box = i.getBoundingClientRect()
      return { currentSrc: i.currentSrc, srcset: i.srcset, sizes: i.sizes,
        natural: [i.naturalWidth, i.naturalHeight], box: [box.width, box.height],
        dpr: devicePixelRatio, fit: getComputedStyle(i).objectFit }
    })
    measurements.card = card
    expect(card.currentSrc).toBe(url(0).replace('/upload/', `/upload/w_${candidate},c_scale,q_80,f_webp,fl_progressive,fl_lossy/`))
    const entries = card.srcset.split(', ').map(entry => {
      const [src, descriptor] = entry.split(' ')
      return { src, width: Number(descriptor.slice(0, -1)), descriptor }
    })
    expect(entries.map(e => e.width)).toEqual([192,256,320,384,480,640,768])
    for (const entry of entries) {
      expect(entry.descriptor).toBe(`${entry.width}w`)
      expect(entry.src).toContain(`/w_${entry.width},c_scale,`)
    }
    expect(entries.find(e => e.src === card.currentSrc)?.width).toBe(candidate)
    expect(card.sizes).toContain('(min-width: 1280px) 292px')
    const received = variants.get(card.currentSrc)
    expect(received).toBeDefined()
    const physical = await sharp(received.body).metadata()
    measurements.card.physical = { width: physical.width, height: physical.height, format: physical.format }
    expect(physical.format).toBe('webp')
    expect([physical.width, physical.height]).toEqual([candidate, candidate])
    expect(card.dpr).toBe(dpr)
    expect(Math.abs(card.box[0] - slot)).toBeLessThan(1)
    expect(Math.abs(card.box[1] - slot)).toBeLessThan(1)
    expect(card.fit).toBe('contain')
    expect(candidate).toBeGreaterThanOrEqual(slot * card.dpr)
    expect(entries.filter(e => e.width < candidate).every(e => e.width < slot * card.dpr)).toBe(true)
    // With w descriptors naturalWidth is density-corrected CSS pixels, not file pixels.
    const selectedDensity = candidate / slot
    for (const natural of card.natural) expect(Math.abs(natural - candidate / selectedDensity)).toBeLessThan(1)
    await page.evaluate(()=>document.fonts.ready)
    measurements.fonts=await page.evaluate(async()=>{
      const names=['--font-heading','--font-body','--font-decorative'].map(k=>getComputedStyle(document.body).getPropertyValue(k).trim().split(',')[0])
      return Promise.all(names.map(async family=>({family,loaded:(await document.fonts.load(`16px ${family}`)).map(f=>f.status)})))
    })
    for(const f of measurements.fonts){expect(f.family).toBeTruthy();expect(f.loaded).toContain('loaded')}
    await snapshot('initial');expect(requests).toHaveLength(1)
    expect(measurements.initial.preloads).toEqual([])
    phase='modal';await page.getByRole('button',{name:'Ver detalles de Fixture E024',exact:true}).click();await loaded(modal())
    await snapshot('modal');expect(requests.filter(r=>r.phase==='modal')).toHaveLength(1)
    expect(requests.at(-1).quality).toBe(85)
    phase='change';await page.getByRole('button',{name:'Ir a imagen 2',exact:true}).click();await loaded(modal());await snapshot('change')
    expect(requests.some(r=>r.quality===95)).toBe(false)
    phase='zoom';await page.locator('[title="Click para ver en pantalla completa"]').click();await loaded(modal());await snapshot('zoom');expect(requests.at(-1).quality).toBe(95)
    phase='zoom-change';await page.getByRole('button',{name:'Ir a imagen 3',exact:true}).click();await loaded(modal());await snapshot('zoom-change')
    await page.screenshot({path:path.join(out,`zoom-${width}-${dpr}.png`)})
    phase='close-zoom';await page.getByRole('button',{name:'×',exact:true}).click();await loaded(modal())
    phase='close';await page.getByRole('button',{name:'×',exact:true}).click();await expect(page.locator('.fixed img')).toHaveCount(0)
    phase='reopen';await page.getByRole('button',{name:'Ver detalles de Fixture E024',exact:true}).click();await loaded(modal());expect(requests.at(-1).quality).toBe(85)
    for(const p of ['initial','modal','change','zoom','zoom-change','close-zoom','reopen']) {
      const list=requests.filter(r=>r.phase===p);expect(new Set(list.map(r=>r.url)).size).toBe(list.length)
    }
    for(scenario of ['missing','broken','terminal']) {
      phase=scenario;await page.goto(origin)
      await page.getByRole('button',{name:'Ver detalles de Fixture E024',exact:true}).click()
      if(scenario==='terminal')await expect(page.locator('.fixed [role=img]')).toHaveAccessibleName('Sin fotografía disponible de Fixture E024')
      else {await loaded(modal());await expect(modal()).toHaveAttribute('alt','Sin fotografía disponible de Fixture E024')}
      await expect(page.getByRole('status',{name:'Cargando imagen'})).toHaveCount(0)
      await snapshot(scenario)
    }
    expect(errors).toEqual([]);expect(blocked).toEqual([])
  } finally {
    fs.writeFileSync(path.join(out,`matrix-${width}-${dpr}.json`),JSON.stringify({width,dpr,requests,errors,blocked,measurements},null,2))
    await context.close()
  }
})
