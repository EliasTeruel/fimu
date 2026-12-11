/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs')
const os = require('node:os')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { createHash } = require('node:crypto')
process.chdir('/work')
const manifest = JSON.parse(fs.readFileSync('/input/manifest.json'))
const results = [], queries = []
let phase = 'setup'
function save() {
  fs.writeFileSync('/evidence/results.json', JSON.stringify(results, null, 2))
  fs.writeFileSync('/evidence/queries.json', JSON.stringify(queries, null, 2))
}
async function main() {
  assert.deepEqual(Object.keys(os.networkInterfaces()), ['lo'])
  assert.equal(fs.existsSync('/var/run/docker.sock'), false)
  assert.equal(fs.existsSync('/input/.env'), false)
  const probe = spawnSync(process.execPath, ['-e', "const s=require('net').connect(443,'1.1.1.1');s.on('connect',()=>process.exit(1));s.on('error',()=>process.exit(0));setTimeout(()=>process.exit(2),2000)"])
  assert.equal(probe.status, 0)
  fs.writeFileSync('/evidence/isolation.json', JSON.stringify({ networkInterfaces: Object.keys(os.networkInterfaces()), childExternalBlocked: true, postgresTransport: 'Unix socket only', dockerSocket: false }, null, 2))
  for (const [name, original] of [['catalogo-publico.ts','lib/catalogo-publico.ts'],['schema.prisma','prisma/schema.prisma']]) {
    assert.equal(createHash('sha256').update(fs.readFileSync(`/input/${name}`)).digest('hex'), manifest.sources[original])
  }
  fs.mkdirSync('/work/prisma', { recursive: true })
  fs.copyFileSync('/input/schema.prisma', '/work/prisma/schema.prisma')
  // No password needed: socket authentication is local to this new networkless lab.
  const url = 'postgresql://fimu_e034b@localhost/fimu_e034b?host=/pgsocket&schema=e034_20261201&connection_limit=1'
  const generate = spawnSync(process.execPath, ['node_modules/prisma/build/index.js','generate','--schema','/work/prisma/schema.prisma'], { env: { ...process.env, DATABASE_URL: url, DIRECT_URL: url }, encoding: 'utf8' })
  fs.writeFileSync('/evidence/generate.log', generate.stdout + generate.stderr)
  assert.equal(generate.status, 0, 'Prisma generate must pass')
  const ts = require('/work/node_modules/typescript')
  const compiled = ts.transpileModule(fs.readFileSync('/input/catalogo-publico.ts','utf8'), { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS } }).outputText
  const exports = {}
  new Function('exports','require',compiled)(exports, name => { throw new Error(`Unexpected helper import: ${name}`) })
  const { catalogPage, catalogPagination } = exports
  const { PrismaClient, Prisma } = require('/work/node_modules/@prisma/client')
  const make = label => {
    const client = new PrismaClient({ datasources: { db: { url } }, log: [{ level: 'query', emit: 'event' }] })
    client.$on('query', event => queries.push({ client: label, phase, sql: event.query, durationMs: event.duration }))
    return client
  }
  const a = make('A'), b = make('B')
  const page = (category, limit, offset, level = 'RepeatableRead') => a.$transaction(tx => catalogPage(tx,category,limit,offset), { isolationLevel: level, timeout: 15000 })
  async function test(name, run) {
    phase = name
    try { await run(); results.push({ name, passed: true }); console.log(`PASS ${name}`) }
    catch (error) { results.push({ name, passed: false, error: error.message }); throw error }
    finally { save() }
  }
  try {
    await test('identity, marker and separate physical connections', async () => {
      for (const client of [a,b]) {
        const [row] = await client.$queryRaw`SELECT current_database() db, current_user AS usr, current_setting('server_version_num') version, current_setting('listen_addresses') listeners, nonce FROM lab_identity`
        assert.equal(row.db,'fimu_e034b'); assert.equal(row.usr,'fimu_e034b')
        assert.equal(row.version,'160015'); assert.equal(row.listeners,''); assert.equal(row.nonce,manifest.nonce)
      }
      const [x] = await a.$queryRaw`SELECT pg_backend_pid() pid`
      const [y] = await b.$queryRaw`SELECT pg_backend_pid() pid`
      assert.notEqual(x.pid,y.pid)
      fs.writeFileSync('/evidence/connections.json',JSON.stringify({ a:x.pid,b:y.pid,prisma:Prisma.prismaVersion },null,2))
    })
    for (const [name,category,limit,offset,expected,total] of [
      ['ordered page','fimu',6,0,[4,3,2,1,8,7],8],
      ['partial page','fimu',6,6,[6,5],8],
      ['empty page','fimu',6,12,[],8],
      ['unknown category','missing',6,0,[],0],
      ['Unicode binding','categoría ñ',6,0,[10],1],
      ['SQL-like literal binding',"fimu' OR 1=1 --",6,0,[11],1],
      ['deep offset','bulk',1,999,[1001],1000],
      ['safe bigint offset','fimu',100,9007199254740900,[],8],
    ]) await test(name,async()=>{ const r=await page(category,limit,offset); assert.deepEqual(r.productosRaw.map(p=>p.id),expected); assert.equal(r.total,total) })
    await test('limit 100, image selection and public detail fields',async()=>{
      const bulk=await page('bulk',100,0); assert.equal(bulk.productosRaw.length,100)
      const r=await page('fimu',6,0), product=r.productosRaw[0]
      assert.deepEqual(product.imagenes.map(i=>i.id),[41,42,43])
      assert.equal(product.imagenes.some(i=>i.esPrincipal),false)
      assert.equal(r.productosRaw.find(p=>p.id===1).imagenUrl,'/synthetic-fallback.svg')
      assert.equal(Object.hasOwn(product,'compradorInfo'),false)
      assert.equal(Object.hasOwn(product,'reservadoPorSessionId'),false)
      assert.ok(product.createdAt instanceof Date)
      assert.equal(catalogPagination(new URLSearchParams('page=2&limit=6')).offset,6)
      assert.equal(catalogPagination(new URLSearchParams('limit=101')),null)
    })
    await test('actual SQL count for populated and empty pages',async()=>{
      const start=queries.length; await page('fimu',6,0)
      const populated=queries.slice(start).filter(q=>q.client==='A')
      const next=queries.length; await page('fimu',6,100)
      const empty=queries.slice(next).filter(q=>q.client==='A')
      const select = list => list.filter(q=>/^\s*SELECT\b/i.test(q.sql))
      assert.equal(select(populated).length,4, 'IDs, count, products and relation images')
      assert.equal(select(empty).length,2, 'Empty page omits product and image detail queries')
      assert.equal(populated.filter(q=>/FROM .*producto_imagenes/.test(q.sql)).length,1)
      fs.writeFileSync('/evidence/query-counts.json',JSON.stringify({ populated:{selects:select(populated).length,total:populated.length,sql:populated.map(q=>q.sql)},empty:{selects:select(empty).length,total:empty.length,sql:empty.map(q=>q.sql)} },null,2))
    })
    async function seed() {
      await b.$executeRaw`DELETE FROM producto_imagenes WHERE "productoId" BETWEEN 9001 AND 9003`
      await b.$executeRaw`DELETE FROM productos WHERE id BETWEEN 9001 AND 9003`
      await b.$executeRaw`INSERT INTO productos(id,nombre,precio,categoria,estado,"createdAt") VALUES (9001,'Concurrent A',100,'concurrency','disponible','2026-01-01'),(9002,'Concurrent B',100,'concurrency','disponible','2026-01-02')`
      await b.$executeRaw`INSERT INTO producto_imagenes(id,"productoId",url,orden) VALUES (9102,9002,'/before.svg',0)`
    }
    const mutations = {
      update: () => b.$executeRaw`UPDATE productos SET estado='vendido',precio=222 WHERE id=9002`,
      insert: () => b.$executeRaw`INSERT INTO productos(id,nombre,precio,categoria,estado,"createdAt") VALUES (9003,'Concurrent C',100,'concurrency','disponible','2026-01-03')`,
      delete: () => b.$transaction(async tx=>{await tx.$executeRaw`DELETE FROM producto_imagenes WHERE "productoId"=9002`;await tx.$executeRaw`DELETE FROM productos WHERE id=9002`}),
      image: () => b.$executeRaw`UPDATE producto_imagenes SET url='/after.svg' WHERE id=9102`,
    }
    for (const level of ['RepeatableRead','ReadCommitted']) for (const kind of Object.keys(mutations)) {
      await test(`${level}: concurrent ${kind}`,async()=>{
        await seed()
        let aPid,bPid, crossed=false
        const operation = a.$transaction(async tx=>{
          const [info] = await tx.$queryRaw`SELECT pg_backend_pid() pid,current_setting('transaction_isolation') isolation`
          aPid=info.pid
          assert.equal(info.isolation,level==='RepeatableRead'?'repeatable read':'read committed')
          const decorated = new Proxy(tx,{get(target,key){
            if(key==='$queryRaw') return async (...args)=>{
              const ids=await target.$queryRaw(...args)
              assert.deepEqual(ids.map(row=>row.id),[9002])
              const [infoB]=await b.$queryRaw`SELECT pg_backend_pid() pid`
              bPid=infoB.pid; assert.notEqual(aPid,bPid)
              // Deterministic barrier: B commits after IDs, before count/details. No sleeps.
              await mutations[kind](); crossed=true
              return ids
            }
            const value=Reflect.get(target,key)
            return typeof value==='function'?value.bind(target):value
          }})
          return catalogPage(decorated,'concurrency',1,0)
        },{isolationLevel:level,timeout:15000,maxWait:5000})
        if(level==='ReadCommitted'&&kind==='delete') await assert.rejects(operation,/Incomplete catalog snapshot/)
        else {
          const r=await operation
          assert.equal(r.productosRaw[0].id,9002)
          assert.equal(r.total,level==='ReadCommitted'&&kind==='insert'?3:2)
          assert.equal(r.productosRaw[0].precio,level==='ReadCommitted'&&kind==='update'?222:100)
          assert.equal(r.productosRaw[0].imagenes[0].url,level==='ReadCommitted'&&kind==='image'?'/after.svg':'/before.svg')
        }
        assert.ok(crossed)
        const fresh=await page('concurrency',3,0)
        if(kind==='delete') assert.deepEqual(fresh.productosRaw.map(p=>p.id),[9001])
        if(kind==='insert') assert.deepEqual(fresh.productosRaw.map(p=>p.id),[9003,9002,9001])
        if(kind==='update') {assert.deepEqual(fresh.productosRaw.map(p=>p.id),[9001,9002]);assert.equal(fresh.productosRaw[1].precio,222)}
        if(kind==='image') assert.equal(fresh.productosRaw[0].imagenes[0].url,'/after.svg')
      })
    }
  } finally { await Promise.all([a.$disconnect(),b.$disconnect()]);save() }
}
main().catch(error=>{console.error(error);process.exitCode=1})
