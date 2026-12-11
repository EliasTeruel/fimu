/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const os = require('node:os')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { performance } = require('node:perf_hooks')
process.chdir('/work')
const manifest = JSON.parse(fs.readFileSync('/input/manifest.json'))
const summary = [], samples = [], plans = []
const hash = value => createHash('sha256').update(value).digest('hex')
const write = (file,data) => fs.writeFileSync(`/evidence/${file}.json`,JSON.stringify(data,null,2))
const persist = () => { write('summary',summary);write('samples',samples);write('plans',plans) }
function stats(values) {
  const sorted=[...values].sort((a,b)=>a-b),mean=values.reduce((a,b)=>a+b,0)/values.length
  return { n:values.length,median:(sorted[14]+sorted[15])/2,p95:sorted[Math.ceil(values.length*.95)-1],min:sorted[0],max:sorted.at(-1),stddev:Math.sqrt(values.reduce((a,b)=>a+(b-mean)**2,0)/values.length) }
}
async function main() {
  assert.deepEqual(Object.keys(os.networkInterfaces()),['lo'])
  assert.equal(fs.existsSync('/var/run/docker.sock'),false)
  const probe=spawnSync(process.execPath,['-e',"const s=require('net').connect(443,'1.1.1.1');s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),2000)"])
  assert.equal(probe.status,0)
  for(const [relative,expected] of Object.entries(manifest.sources)) assert.equal(hash(fs.readFileSync(`/input/${relative.split('/').at(-1)}`)),expected)
  fs.mkdirSync('/work/prisma',{recursive:true});fs.copyFileSync('/input/schema.prisma','/work/prisma/schema.prisma')
  const url='postgresql://fimu_e034b@localhost/fimu_e034b?host=/pgsocket&schema=e034_20261201&connection_limit=1'
  const generated=spawnSync(process.execPath,['node_modules/prisma/build/index.js','generate','--schema','/work/prisma/schema.prisma'],{env:{...process.env,DATABASE_URL:url,DIRECT_URL:url},encoding:'utf8'})
  fs.writeFileSync('/evidence/generate.log',generated.stdout+generated.stderr);assert.equal(generated.status,0)
  const {PrismaClient,Prisma}=require('/work/node_modules/@prisma/client')
  const ts=require('/work/node_modules/typescript')
  const client=new PrismaClient({datasources:{db:{url}},log:[{emit:'event',level:'query'}]})
  let capture=null, boundaryResolve=null, boundaryToken='', boundaryNumber=0
  client.$on('query',e=>{
    if(boundaryResolve && e.query.includes(boundaryToken)){const resolve=boundaryResolve;boundaryResolve=null;resolve();return}
    if(capture) capture.push({sql:e.query,params:JSON.parse(e.params),duration:e.duration})
  })
  async function eventBoundary(){
    boundaryToken=`e034_boundary_${++boundaryNumber}`
    const seen=new Promise(resolve=>{boundaryResolve=resolve})
    const timer=setTimeout(()=>{throw new Error('Query event boundary timed out')},10000)
    try {await client.$queryRawUnsafe(`SELECT 1 /* ${boundaryToken} */`);await seen}
    finally {clearTimeout(timer)}
  }
  const frozen=Date.parse('2026-10-27T12:00:00Z')
  class FixedDate extends Date {constructor(...args){super(...(args.length?args:[frozen]))}static now(){return frozen}}
  function load(source,imports,clock=Date){
    const compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS}}).outputText
    const exports={}
    new Function('exports','require','console','Date',compiled)(exports,name=>{assert.ok(Object.hasOwn(imports,name),`Unexpected import ${name}`);return imports[name]}, {log(){},error(error){throw error}},clock)
    return exports
  }
  const helper=load(fs.readFileSync('/input/catalogo-publico.ts','utf8'),{})
  const policy=load(fs.readFileSync('/input/reserva-policy.ts','utf8'),{'@js-temporal/polyfill':require('/work/node_modules/@js-temporal/polyfill')},FixedDate)
  const baselineSource=fs.readFileSync('/input/baseline-helper.ts','utf8')
  const baselineHelper=load(baselineSource,{})
  let materialized=null
  const wrap=tx=>new Proxy(tx,{get(target,key){
    if(key==='$queryRaw')return async (...args)=>{
      const rows=await target.$queryRaw(...args)
      if(materialized && args[0].join('').includes('CROSS JOIN LATERAL')) {
        materialized.images+=rows.length
        materialized.approxDetailJsonBytes+=Buffer.byteLength(JSON.stringify(rows))
      }
      return rows
    }
    if(key==='producto')return new Proxy(target.producto,{get(model,method){
      if(method==='findMany')return async args=>{const rows=await model.findMany(args);if(materialized){materialized.products+=rows.length;materialized.images+=rows.reduce((n,r)=>n+(r.imagenes?.length||0),0);materialized.approxDetailJsonBytes+=Buffer.byteLength(JSON.stringify(rows))}return rows}
      return typeof model[method]==='function'?model[method].bind(model):model[method]
    }})
    if(key==='$transaction')return (callback,options)=>target.$transaction(tx=>callback(wrap(tx)),options)
    const value=Reflect.get(target,key);return typeof value==='function'?value.bind(target):value
  }})
  const imports=(db, selectedHelper=helper)=>{
    const dependencies={'@/lib/prisma':{prisma:db},'@/lib/catalogo-publico':selectedHelper,'@/lib/reserva-policy':policy,'next/server':require('/work/node_modules/next/server')};
    return {...dependencies,'@/lib/catalogo-response':load(fs.readFileSync('/input/catalogo-response.ts','utf8'),dependencies)};
  }
  const actualSource=fs.readFileSync('/input/route.ts','utf8')
  const routes={baseline:load(actualSource,imports(client,baselineHelper)).GET,current:load(actualSource,imports(client)).GET}
  const traced={baseline:load(actualSource,imports(wrap(client),baselineHelper)).GET,current:load(actualSource,imports(wrap(client))).GET}
  async function call(route,scenario){
    const request=new Request(`http://fixture.invalid/api/productos/publico?categoria=${scenario.category}&limit=${scenario.limit}&page=${scenario.page}`)
    const start=performance.now();const response=await route(request);const ms=performance.now()-start
    assert.equal(response.status,200);const body=await response.json()
    return {ms,body}
  }
  try {
    const [identity]=await client.$queryRaw`SELECT current_database() db,current_user AS usr,current_setting('server_version_num') version,current_setting('listen_addresses') listeners,nonce FROM lab_identity`
    assert.equal(identity.db,'fimu_e034b');assert.equal(identity.usr,'fimu_e034b');assert.equal(identity.version,'160015');assert.equal(identity.listeners,'');assert.equal(identity.nonce,manifest.nonce)
    const cardinality=await client.$queryRaw`SELECT categoria,count(*)::int products FROM productos GROUP BY categoria ORDER BY categoria`
    const indexes=await client.$queryRaw`SELECT tablename,indexdef FROM pg_indexes WHERE schemaname='e034_20261201'`
    write('environment',{prisma:Prisma.prismaVersion,node:process.version,platform:process.platform,cpu:os.cpus()[0].model,cpusVisible:os.cpus().length,poolConnections:1,clock:'2026-10-27T12:00:00Z',warmup:5,samplesPerVariant:30,cardinality,indexes,baselineSha256:hash(baselineSource),networkInterfaces:Object.keys(os.networkInterfaces()),childNetworkBlocked:true})
    const scenarios=[
      ['small-first','bench-small',6,1],['normal-first','bench-normal',6,1],
      ['large-first','bench-large',6,1],['large-middle','bench-large',20,125],
      ['large-deep','bench-large',100,50],['large-empty','bench-large',6,835],
      ['images-one','bench-images',1,1],['images-six','bench-images',6,1],
      ['images-twenty','bench-images',20,1],['images-hundred','bench-images',100,1],
    ].map(([name,category,limit,page])=>({name,category,limit,page}))
    for(const scenario of scenarios){
      const first={}
      for(const variant of ['baseline','current']) first[variant]=await call(routes[variant],scenario)
      assert.deepEqual(first.current.body,first.baseline.body,'Both real routes must return the same public JSON')
      for(let i=0;i<5;i++) for(const variant of i%2?['current','baseline']:['baseline','current']) await call(routes[variant],scenario)
      const times={baseline:[],current:[]}
      for(let i=0;i<30;i++)for(const variant of i%2?['current','baseline']:['baseline','current']){
        const r=await call(routes[variant],scenario);assert.deepEqual(r.body,first.baseline.body)
        times[variant].push(r.ms);samples.push({scenario:scenario.name,variant,iteration:i,ms:r.ms})
      }
      const detail={}
      for(const variant of ['baseline','current']){
        await eventBoundary()
        capture=[];materialized={products:0,images:0,approxDetailJsonBytes:0}
        const r=await call(traced[variant],scenario)
        await eventBoundary()
        const events=capture;capture=null;const metrics=materialized;materialized=null
        assert.equal(events.filter(e=>/^\s*SELECT\b/i.test(e.sql)).length,r.body.productos.length?4:2,'Query capture must contain exactly one complete route call')
        let databaseRows=0,imageRows=0
        for(const [index,event] of events.entries())if(/^\s*SELECT\b/i.test(event.sql)){
          // Replay only captured, trusted SELECTs with the same synthetic bindings.
          const explain=await client.$queryRawUnsafe(`EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) ${event.sql}`,...event.params)
          const plan=explain[0]['QUERY PLAN'][0]
          databaseRows+=plan.Plan['Actual Rows']
          if(/FROM[\s\S]*producto_imagenes/.test(event.sql))imageRows+=plan.Plan['Actual Rows']
          plans.push({scenario:scenario.name,variant,index,sql:event.sql,plan})
        }
        if(variant==='current')assert.ok(imageRows<=r.body.productos.length*3,'Database output must be bounded per product')
        const serializeStart=performance.now();const json=JSON.stringify(r.body);const serializationMs=performance.now()-serializeStart
        detail[variant]={...metrics,selects:events.filter(e=>/^\s*SELECT\b/i.test(e.sql)).length,statements:events.length,postgresOutputRows:databaseRows,postgresImageRows:imageRows,responseJsonBytes:Buffer.byteLength(json),serializationMs}
      }
      summary.push({...scenario,baseline:stats(times.baseline),current:stats(times.current),initialUnwarmedMs:{baseline:first.baseline.ms,current:first.current.ms},detail,equalPublicJson:true})
      persist();console.log(`PASS ${scenario.name}: baseline ${stats(times.baseline).median.toFixed(2)} ms; current ${stats(times.current).median.toFixed(2)} ms`)
    }
    assert.equal(samples.length,600)
  }finally{await client.$disconnect();persist()}
}
main().catch(error=>{console.error(error);process.exitCode=1})
