/* eslint-disable @typescript-eslint/no-require-imports */
// E00 only. No application imports, credentials, HAR, response bodies or state export.
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '../../..');
const output = path.join(root, 'output/playwright');
fs.mkdirSync(output, { recursive: true });
const origin = 'https://fimu2025.vercel.app';
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 12);
function safeUrl(value) {
  try {
    const u = new URL(value);
    if (u.origin === origin) {
      const q = new URLSearchParams();
      for (const k of ['page', 'limit', 'categoria']) if (u.searchParams.has(k)) q.set(k, u.searchParams.get(k));
      return u.pathname.replace(/\/api\/productos\/\d+/, '/api/productos/[id]') + (q.size ? '?' + q : '');
    }
    return (u.hostname === 'res.cloudinary.com' ? 'cloudinary/' : 'external/') + hash(value.split('?')[0]);
  } catch { return '[non-http]'; }
}
function safeText(t) {
  return t.replace(/https?:\/\/[^\s"'<>]+/g, safeUrl).replace(/[a-f0-9]{32,}/gi, '[identifier]').slice(0, 350);
}
function allowed(url, method) {
  const u = new URL(url);
  // Inspected POST: only issues a guest HttpOnly cookie; no DB write.
  if (u.origin === origin && u.pathname === '/api/sesion' && method === 'POST') return true;
  if (method !== 'GET' && method !== 'HEAD') return false;
  if (u.hostname === 'res.cloudinary.com') return true;
  if (u.origin !== origin) return false;
  return ['/', '/accesorios', '/como-comprar', '/preguntas-frecuentes', '/login'].includes(u.pathname)
    || ['/api/configuracion/categorias', '/api/productos/publico', '/api/carrito', '/api/carrito/count'].includes(u.pathname)
    || /^\/api\/productos\/\d+$/.test(u.pathname)
    || u.pathname.startsWith('/_next/static/')
    || /^\/(favicon\.ico|placeholder\.png|logo[^/]*\.(png|svg|webp))$/.test(u.pathname);
}
async function setup(browser, device, mockState=null) {
  const context = await browser.newContext({ viewport: device === 'mobile' ? {width:390,height:844} : {width:1365,height:900},
    deviceScaleFactor: device === 'mobile' ? 2 : 1, isMobile: device === 'mobile', hasTouch: device === 'mobile',
    locale: 'es-AR', timezoneId: 'America/Argentina/Buenos_Aires', serviceWorkers: 'block' });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const cdp = await context.newCDPSession(page);
  const state = { network: [], blocked: [], console: [], errors: [], requests: new Map() };
  await cdp.send('Network.enable');
  await cdp.send('Performance.enable');
  await cdp.send('Network.emulateNetworkConditions', {offline:false,latency:150,downloadThroughput:1600*1000/8,uploadThroughput:750*1000/8,connectionType:'cellular4g'});
  await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
  await cdp.send('Fetch.enable', {patterns:[{urlPattern:'*',requestStage:'Request'}]});
  cdp.on('Fetch.requestPaused', async e => {
    if(mockState && new URL(e.request.url).origin===origin && new URL(e.request.url).pathname.startsWith('/api/')) {
      const u=new URL(e.request.url); let status=200, body={};
      const category=u.searchParams.get('categoria')||'fimu';const pageNo=Number(u.searchParams.get('page')||1);
      if(u.pathname==='/api/sesion') {body={sessionId:'synthetic-e00'};if(mockState.scenario==='session-fails')status=500;}
      else if(u.pathname==='/api/configuracion/categorias') body=['fimu','perchero'].map((categoria,i)=>({categoria,nombreMostrar:categoria,visible:true,orden:i,icono:null}));
      else if(u.pathname==='/api/carrito/count') {
        if(mockState.scenario==='count-rejects'){mockState.calls.push({path:u.pathname,status:'network-failed'});await cdp.send('Fetch.failRequest',{requestId:e.requestId,errorReason:'Failed'});return;}
        if(mockState.scenario==='count-delayed') await new Promise(r=>setTimeout(r,3000));body={count:0};
      } else if(u.pathname==='/api/carrito') body=[];
      else if(u.pathname==='/api/productos/publico') {
        if(mockState.scenario==='race' && category==='perchero') await new Promise(r=>setTimeout(r,1200));
        const empty=mockState.scenario==='empty';
        if(mockState.scenario==='products-fails') status=500;
        body={productos:empty?[]:Array.from({length:6},(_,i)=>({id:(category==='fimu'?10000:20000)+pageNo*10+i,nombre:`SYNTHETIC ${category.toUpperCase()} ${pageNo}-${i}`,descripcion:'Fixture E00',precio:100,stock:1,estado:'disponible',categoria:category,
          imagenUrl:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22%3E%3Crect width=%22400%22 height=%22400%22 fill=%22gray%22/%3E%3C/svg%3E',imagenes:[]})),
          pagination:{page:pageNo,limit:6,total:empty?0:12,totalPages:empty?0:2,hasMore:!empty&&pageNo===1}};
      } else {status=403;body={error:'Blocked by E00 fixture'};}
      mockState.calls.push({path:u.pathname,category,page:pageNo,status});
      try{await cdp.send('Fetch.fulfillRequest',{requestId:e.requestId,responseCode:status,responseHeaders:[{name:'Content-Type',value:'application/json'},{name:'Cache-Control',value:'no-store'}],body:Buffer.from(JSON.stringify(body)).toString('base64')});}catch{/* closing */}
      return;
    }
    const yes = allowed(e.request.url, e.request.method);
    if (!yes) state.blocked.push({route:safeUrl(e.request.url),method:e.request.method});
    try { await cdp.send(yes?'Fetch.continueRequest':'Fetch.failRequest', yes?{requestId:e.requestId}:{requestId:e.requestId,errorReason:'BlockedByClient'}); } catch { /* page closing */ }
  });
  cdp.on('Network.requestWillBeSent', e => {
    const row = {route:safeUrl(e.request.url),method:e.request.method,type:e.type,start:e.timestamp,initiator:e.initiator.type,
      initiatorScript:e.initiator.stack?.callFrames?.[0]?.url ? safeUrl(e.initiator.stack.callFrames[0].url):null,transferBytes:0,decodedBytes:0};
    state.network.push(row); state.requests.set(e.requestId,row);
  });
  cdp.on('Network.requestServedFromCache', e => { const r=state.requests.get(e.requestId); if(r) r.cached=true; });
  cdp.on('Network.responseReceived', e => { const r=state.requests.get(e.requestId); if(r) Object.assign(r,{status:e.response.status,mime:e.response.mimeType,response:e.timestamp,
    diskCache:e.response.fromDiskCache,serviceWorker:e.response.fromServiceWorker,waitTtfbMs:e.response.timing?e.response.timing.receiveHeadersStart-e.response.timing.sendEnd:null}); });
  cdp.on('Network.dataReceived', e => { const r=state.requests.get(e.requestId); if(r) r.decodedBytes+=e.dataLength; });
  cdp.on('Network.loadingFinished', e => { const r=state.requests.get(e.requestId); if(r) Object.assign(r,{end:e.timestamp,transferBytes:e.encodedDataLength,totalMs:(e.timestamp-r.start)*1000}); });
  cdp.on('Network.loadingFailed', e => { const r=state.requests.get(e.requestId); if(r) Object.assign(r,{failure:e.errorText,end:e.timestamp}); });
  page.on('console', m => { if(['warning','error'].includes(m.type())) state.console.push({type:m.type(),text:safeText(m.text())}); });
  page.on('pageerror', e => state.errors.push(safeText(e.message)));
  await page.addInitScript(() => {
    const d = window.__e00 = { firstCardDomMs:null, firstCardVisibleMs:null, firstImageLoadedMs:null, firstImageVisibleMs:null,
      lcp:null, cls:0, clsSum:0, longTasks:[], transitions:[], rafGaps:[], cardsAtFirst:null };
    const visible = el => { const r=el.getBoundingClientRect(); return r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0; };
    new PerformanceObserver(list => { for(const e of list.getEntries()) d.lcp={ms:e.startTime,tag:e.element?.tagName,class:e.element?.className,size:e.size}; }).observe({type:'largest-contentful-paint',buffered:true});
    let sessionStart=0, previousShift=0, sessionValue=0;
    new PerformanceObserver(list => { for(const e of list.getEntries()) if(!e.hadRecentInput){
      d.clsSum+=e.value;
      if(e.startTime-previousShift>1000 || e.startTime-sessionStart>5000){sessionStart=e.startTime;sessionValue=0;}
      previousShift=e.startTime;sessionValue+=e.value;d.cls=Math.max(d.cls,sessionValue);
    }}).observe({type:'layout-shift',buffered:true});
    new PerformanceObserver(list => { for(const e of list.getEntries()) d.longTasks.push({start:e.startTime,duration:e.duration}); }).observe({type:'longtask',buffered:true});
    let last=performance.now();
    const tick = now => {
      if(now-last>50) d.rafGaps.push({start:last,duration:now-last}); last=now;
      const cards=[...document.querySelectorAll('main h3')];
      if(cards.length && d.firstCardDomMs===null){ d.firstCardDomMs=now;d.cardsAtFirst=cards.length; }
      if(cards.some(visible) && d.firstCardVisibleMs===null) d.firstCardVisibleMs=now;
      const imgs=[...document.querySelectorAll('main .aspect-square img')].filter(el=>el.complete&&el.naturalWidth>0);
      if(imgs.length && d.firstImageLoadedMs===null) d.firstImageLoadedMs=now;
      if(imgs.some(visible) && d.firstImageVisibleMs===null) d.firstImageVisibleMs=now;
      if(now<120000) requestAnimationFrame(tick);
    }; requestAnimationFrame(tick);
  });
  return { context,page,cdp,state };
}
async function metrics(cdp) {
  const m=await cdp.send('Performance.getMetrics');
  const keys=['Timestamp','Nodes','Documents','JSEventListeners','JSHeapUsedSize','JSHeapTotalSize','ScriptDuration','TaskDuration','LayoutDuration','LayoutCount','RecalcStyleCount'];
  return Object.fromEntries(m.metrics.filter(x=>keys.includes(x.name)).map(x=>[x.name,x.value]));
}
async function inspect(page) {
  const result=await page.evaluate(() => ({viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},
    cards:document.querySelectorAll('main h3').length, domNodes:document.querySelectorAll('*').length,
    gridColumns:document.querySelector('main .grid')?getComputedStyle(document.querySelector('main .grid')).gridTemplateColumns:null,
    gridCss:(()=>{let css='';for(const sheet of document.styleSheets){try{css+=[...sheet.cssRules].map(r=>r.cssText).join('');}catch{/* cross-origin */}}return {mdGrid3:css.includes('.md\\:grid-cols-3'),lgGrid4:css.includes('.lg\\:grid-cols-4')};})(),
    images:[...document.images].map(img=>{const r=img.getBoundingClientRect();return {src:img.currentSrc,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,
      width:r.width,height:r.height,top:r.top,visible:r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight,loaded:img.complete&&img.naturalWidth>0,loading:img.loading,fetchPriority:img.fetchPriority,srcset:!!img.srcset};}),
    timing:window.__e00,navigation:performance.getEntriesByType('navigation').map(n=>({ttfbMs:n.responseStart-n.startTime,totalMs:n.responseEnd-n.startTime,domContentLoadedMs:n.domContentLoadedEventEnd})),
    controls:[...document.querySelectorAll('button,input,select')].map(e=>({tag:e.tagName,type:e.getAttribute('type'),label:e.getAttribute('aria-label')||e.textContent?.trim().slice(0,80)}))}));
  result.images=result.images.map(i=>({...i,src:safeUrl(i.src)})); return result;
}
async function axe(page) {
  const r=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze();
  return {version:r.testEngine.version,passes:r.passes.length,incomplete:r.incomplete.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length})),
    violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,helpUrl:v.helpUrl,tags:v.tags,nodes:v.nodes.map(n=>({target:n.target,summary:safeText(n.failureSummary||'')}))}))};
}
function serializeNetwork(rows) {
  const t0=rows.find(r=>r.type==='Document')?.start||rows[0]?.start||0;
  return rows.map(r=>({...r,startMs:(r.start-t0)*1000,responseMs:r.response?(r.response-t0)*1000:null,endMs:r.end?(r.end-t0)*1000:null,start:undefined,response:undefined,end:undefined}));
}
async function main() {
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const meta={chrome:browser.version(),playwright:require('playwright/package.json').version,axe:require('axe-core/package.json').version,
    platform:os.platform(),cpu:os.cpus()[0]?.model,logicalCpus:os.cpus().length,ramBytes:os.totalmem(),network:{downloadKbit:1600,uploadKbit:750,latencyMs:150,cpuRate:4},
    commit:'8466df03105677fe4b4a14b3fe4fdaded3fccf20',deploymentCommit:'unknown',date:new Date().toISOString()};
  try {
    if(process.argv.includes('--probe')){
      const {context,page,cdp,state}=await setup(browser,'mobile');
      await page.goto(origin,{waitUntil:'domcontentloaded',timeout:45000});
      await page.waitForTimeout(10000);
      const result={meta,inspection:await inspect(page),metrics:await metrics(cdp),network:serializeNetwork(state.network),blocked:state.blocked,console:state.console,errors:state.errors,
        snapshot:await page.locator('body').ariaSnapshot()};
      fs.writeFileSync(path.join(output,'e00-probe.json'),JSON.stringify(result,null,2));
      await page.screenshot({path:path.join(output,'e00-probe.png')});
      console.log(JSON.stringify({meta,snapshot:result.snapshot,cards:result.inspection.cards,blocked:result.blocked,errors:result.errors}));
      await context.close();
    }
    if(process.argv.includes('--measure')) {
      const deviceArg=process.argv.find(x=>x.startsWith('--device='))?.split('=')[1];
      const results=[];
      for(const device of deviceArg?[deviceArg]:['desktop','mobile']) for(const route of ['/','/accesorios']) for(let run=1;run<=3;run++) {
        const env=await setup(browser,device);
        try {
          for(const cache of ['cold','warm']) {
            const {page,cdp,state}=env;
            state.network=[];state.blocked=[];state.console=[];state.errors=[];state.requests.clear();
            const before=await metrics(cdp);
            await page.goto(origin+route,{waitUntil:'commit',timeout:45000});
            await page.waitForFunction(()=>performance.now()>=10000,{},{timeout:20000});
            const initial=await inspect(page), initialMetrics=await metrics(cdp);
            const initialNetwork=serializeNetwork(state.network.map(r=>({...r})));
            const interactions=[];
            if(initial.cards) {
              const card=page.locator('main h3').first();
              await card.scrollIntoViewIfNeeded();
              let start=await page.evaluate(()=>performance.now());
              await card.click();
              const modal=page.locator('div.fixed.inset-0.z-50');
              await modal.waitFor();
              const feedbackMs=await page.evaluate(s=>performance.now()-s,start);
              const mi=modal.locator('div.cursor-zoom-in img');
              await mi.evaluate(img=>img.complete&&img.naturalWidth?Promise.resolve():new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true});}));
              await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
              interactions.push({action:'modal',feedbackMs,imageReadyMs:await page.evaluate(s=>performance.now()-s,start)});
              const modalImages=(await inspect(page)).images;
              const second=page.getByRole('button',{name:'Ir a imagen 2',exact:true});
              if(await second.count()) {
                const old=await mi.getAttribute('src'); start=await page.evaluate(()=>performance.now());
                await second.click();
                await page.waitForFunction(src=>{const im=document.querySelector('div.cursor-zoom-in img');return im&&im.src!==src&&im.complete&&im.naturalWidth>0;},old);
                await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
                interactions.push({action:'image2',imageReadyMs:await page.evaluate(s=>performance.now()-s,start)});
              } else interactions.push({action:'image2',notApplicable:'single image'});
              start=await page.evaluate(()=>performance.now());
              await modal.locator('div.cursor-zoom-in').click();
              const zoom=page.locator('div.fixed.inset-0').filter({has:page.locator('div.relative.w-full.h-full')});
              await zoom.waitFor();
              await zoom.locator('img').evaluate(img=>img.complete&&img.naturalWidth?Promise.resolve():new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true});}));
              await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
              interactions.push({action:'zoom',imageReadyMs:await page.evaluate(s=>performance.now()-s,start),images:(await inspect(page)).images});
              await zoom.getByRole('button',{name:'×',exact:true}).click();
              await modal.getByRole('button',{name:'×',exact:true}).click();
              interactions.push({action:'modalImages',images:modalImages});
              const beforeScroll=await inspect(page);start=await page.evaluate(()=>performance.now());
              for(let step=0;step<8;step++) {
                await page.mouse.wheel(0,600);await page.waitForTimeout(400);
                if(await page.locator('main h3').count()>beforeScroll.cards) break;
              }
              await page.waitForTimeout(1500);
              const afterScroll=await inspect(page);
              interactions.push({action:'scroll',elapsedMs:await page.evaluate(s=>performance.now()-s,start),cardsBefore:beforeScroll.cards,cardsAfter:afterScroll.cards,
                nodesBefore:beforeScroll.domNodes,nodesAfter:afterScroll.domNodes,rafGaps:afterScroll.timing.rafGaps.filter(g=>g.start>=start)});
            }
            const cat=page.getByRole('button',{name:/VER PERCHERO/});
            interactions.push({action:'category',available:await cat.count()>0});
            const final=await inspect(page), finalMetrics=await metrics(cdp);
            const result={device,route,run,cache,date:new Date().toISOString(),initial,initialNetwork,
              scriptInitialMs:(initialMetrics.ScriptDuration-before.ScriptDuration)*1000,initialMetrics,finalMetrics,final,interactions,
              network:serializeNetwork(state.network),blocked:state.blocked,console:state.console,errors:state.errors};
            results.push(result);
            fs.writeFileSync(path.join(output,`e00-measure-${device}.json`),JSON.stringify({meta,results},null,2));
            console.log(JSON.stringify({device,route,run,cache,cards:initial.cards,firstCardMs:initial.timing.firstCardDomMs,lcp:initial.timing.lcp,
              transferred:initialNetwork.reduce((n,r)=>n+r.transferBytes,0),requests:initialNetwork.length,actions:interactions.filter(a=>a.action!=='modalImages').map(a=>({...a,images:undefined,rafGaps:undefined})),blocked:state.blocked.length}));
            await page.goto('about:blank');
          }
        } finally { await env.context.close(); }
        if(run<3) await new Promise(r=>setTimeout(r,30000));
      }
    }
    if(process.argv.includes('--access')) {
      const results=[];
      for(const device of ['desktop','mobile']) {
        const {context,page,state}=await setup(browser,device);
        try {
          await page.goto(origin,{waitUntil:'domcontentloaded'});
          await page.locator('main h3').first().waitFor();
          const entry={device,home:await axe(page),initial:await inspect(page),keyboard:[]};
          await page.screenshot({path:path.join(output,`e00-${device}-home.png`)});
          await page.evaluate(()=>document.activeElement?.blur());
          for(let i=0;i<8;i++){
            await page.keyboard.press('Tab');
            entry.keyboard.push(await page.evaluate(()=>({tag:document.activeElement.tagName,href:document.activeElement.getAttribute('href'),label:document.activeElement.getAttribute('aria-label'),text:document.activeElement.textContent?.trim().slice(0,60)})));
          }
          await page.locator('main h3').nth(2).click();
          const modal=page.locator('div.fixed.inset-0.z-50');await modal.waitFor();
          entry.focusOnOpen=await page.evaluate(()=>({tag:document.activeElement.tagName,inModal:!!document.activeElement.closest('div.fixed.inset-0.z-50')}));
          const galleryButton=page.getByRole('button',{name:'Ir a imagen 2',exact:true});
          if(await galleryButton.count()) {
            const old=await modal.locator('div.cursor-zoom-in img').getAttribute('src');
            const started=await page.evaluate(()=>performance.now());await galleryButton.click();
            await page.waitForFunction(src=>{const i=document.querySelector('div.cursor-zoom-in img');return i&&i.src!==src&&i.complete&&i.naturalWidth>0;},old);
            entry.galleryChangeMs=await page.evaluate(s=>performance.now()-s,started);
          }
          entry.modal=await axe(page);entry.modalSnapshot=await page.locator('body').ariaSnapshot();
          entry.modalTabSequence=[];
          for(let i=0;i<8;i++){await page.keyboard.press('Tab');entry.modalTabSequence.push(await page.evaluate(()=>({tag:document.activeElement.tagName,inModal:!!document.activeElement.closest('div.fixed.inset-0.z-50'),href:document.activeElement.getAttribute('href')})));}
          entry.dialogRoles=await page.getByRole('dialog').count();
          entry.bodyOverflow=await page.evaluate(()=>getComputedStyle(document.body).overflow);
          const y=await page.evaluate(()=>scrollY);
          await page.mouse.move(5,500);await page.mouse.wheel(0,600);await page.waitForTimeout(300);
          entry.backgroundScrollDelta=await page.evaluate(y=>scrollY-y,y);
          await page.keyboard.press('Escape');entry.escapeClosedModal=await modal.count()===0;
          if(await modal.count()) {
            await page.screenshot({path:path.join(output,`e00-${device}-modal.png`)});
            await modal.locator('div.cursor-zoom-in').click();
            const zoom=page.locator('div.fixed.inset-0').filter({has:page.locator('div.relative.w-full.h-full')});
            await zoom.waitFor();entry.zoom=await axe(page);
            await page.keyboard.press('Escape');entry.escapeClosedZoom=await zoom.count()===0;
            if(await zoom.count()) {
              await page.screenshot({path:path.join(output,`e00-${device}-zoom.png`)});
              await zoom.getByRole('button',{name:'×',exact:true}).click();
            }
            await modal.getByRole('button',{name:'×',exact:true}).click();
          }
          entry.focusAfterClose=await page.evaluate(()=>({tag:document.activeElement.tagName,insideCard:!!document.activeElement.closest('main .grid > div')}));
          await page.goto(origin+'/accesorios',{waitUntil:'domcontentloaded'});await page.waitForTimeout(5000);
          entry.accessories=await axe(page);entry.accessoriesSnapshot=await page.locator('body').ariaSnapshot();
          await page.goBack({waitUntil:'domcontentloaded'});await page.waitForTimeout(1500);
          entry.historyBack={route:new URL(page.url()).pathname,cards:await page.locator('main h3').count()};
          await page.goForward({waitUntil:'domcontentloaded'});await page.waitForTimeout(1500);
          entry.historyForward={route:new URL(page.url()).pathname,cards:await page.locator('main h3').count()};
          entry.blocked=state.blocked;entry.console=state.console;entry.errors=state.errors;
          results.push(entry);fs.writeFileSync(path.join(output,'e00-accessibility.json'),JSON.stringify({meta,results},null,2));
          console.log(JSON.stringify({device,home:entry.home.violations.map(v=>v.id),modal:entry.modal.violations.map(v=>v.id),zoom:entry.zoom?.violations.map(v=>v.id),escapeClosed:entry.escapeClosedModal,backgroundScrollDelta:entry.backgroundScrollDelta}));
        } finally { await context.close(); }
      }
    }
    if(process.argv.includes('--mock')) {
      const results=[];
      for(const scenario of ['normal','race','empty','session-fails','products-fails','count-rejects','count-delayed']) {
        const fixture={scenario,calls:[]};const {context,page,state}=await setup(browser,'mobile',fixture);
        try {
          await page.goto(origin,{waitUntil:'domcontentloaded',timeout:45000});
          for(let i=0;i<40&&!fixture.calls.some(c=>c.path==='/api/sesion');i++)await page.waitForTimeout(500);
          await page.waitForTimeout(5000);
          const entry={scenario,initial:await inspect(page)};
          if(scenario==='normal'||scenario==='race'){
            const categoryStart=await page.evaluate(()=>performance.now());
            await page.getByRole('button',{name:/VER PERCHERO/}).click();
            if(scenario==='race')await page.getByRole('button',{name:/VER COLECCIÓN FIMU/}).click();
            await page.waitForTimeout(1800);
            entry.categoryObservationAfterMs=await page.evaluate(s=>performance.now()-s,categoryStart);
            entry.categoryResult={headings:await page.locator('main h3').allTextContents(),url:safeUrl(page.url()),button:await page.locator('main button').allTextContents()};
            if(scenario==='normal'){
              await page.getByRole('button',{name:/VER COLECCIÓN FIMU/}).click();await page.waitForTimeout(1000);
              entry.returnCategory={headings:await page.locator('main h3').allTextContents(),url:safeUrl(page.url())};
            }
          }
          entry.snapshot=await page.locator('body').ariaSnapshot();entry.calls=fixture.calls;entry.blocked=state.blocked;entry.errors=state.errors;
          results.push(entry);fs.writeFileSync(path.join(output,'e00-mocked-scenarios.json'),JSON.stringify({meta,results},null,2));
          console.log(JSON.stringify({scenario,cards:entry.initial.cards,firstCardMs:entry.initial.timing.firstCardDomMs,category:entry.categoryResult,apiCalls:fixture.calls.length}));
        } finally {await context.close();}
      }
    }
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(safeText(e.message));process.exitCode=1;});
module.exports={setup,inspect,metrics,axe,serializeNetwork,safeUrl,safeText};
