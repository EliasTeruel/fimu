/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require('node:fs'), assert=require('node:assert/strict'), {spawnSync}=require('node:child_process')
const {PrismaClient,Prisma}=require('/work/node_modules/@prisma/client')
const {createPrismaAdapter}=require('/work/lib/prisma-adapter.cjs')
const url='postgresql://fimu_e034b@localhost/fimu_e034b?host=/pgsocket&schema=reservation_fixture&connection_limit=1'
const results=[]
async function main(){
  fs.writeFileSync('/work/reservation.config.ts',`import {defineConfig} from 'prisma/config';export default defineConfig({schema:'prisma/schema.prisma',datasource:{url:${JSON.stringify(url)}}})`)
  const push=spawnSync(process.execPath,['/work/node_modules/prisma/build/index.js','db','push','--config','/work/reservation.config.ts'],{cwd:'/work',encoding:'utf8'})
  fs.writeFileSync('/evidence/reservation-schema.log',push.stdout+push.stderr);assert.equal(push.status,0,'Create fresh synthetic schema')
  const a=new PrismaClient({adapter:createPrismaAdapter(url)}), b=new PrismaClient({adapter:createPrismaAdapter(url)})
  const ts=require('/work/node_modules/typescript'), cache={}
  class AccessError extends Error{constructor(status,message){super(message);this.status=status}}
  function load(name){
    if(cache[name])return cache[name]
    const exp={};cache[name]=exp
    const compiled=ts.transpileModule(fs.readFileSync('/input/'+name+'.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText
    new Function('exports','require',compiled)(exp,p=>{
      if(p==='@prisma/client')return {Prisma}
      if(p==='@/lib/prisma')return {prisma:a}
      if(p==='@/lib/api-identity')return {AccessError}
      if(p==='@/lib/reserva-policy')return load('reserva-policy')
      if(p==='@/lib/reserva-notifications')return {notifyExpiration:()=>{throw new Error('External notification forbidden')}}
      if(p==='@js-temporal/polyfill')return require('/work/node_modules/@js-temporal/polyfill')
      throw new Error('Unexpected import '+p)
    });return exp
  }
  const service=load('reserva-service'), policy={...load('reserva-policy').initialPolicy,pausaAutomaticaHabilitada:false}
  async function test(name,fn){await fn();results.push({name,passed:true});fs.writeFileSync('/evidence/reservations.json',JSON.stringify(results,null,2));console.log('PASS '+name)}
  const seed=()=>a.producto.create({data:{nombre:'Synthetic reservation',precio:100,stock:1,estado:'reservado',reservaPolitica:policy,reservaExpiraEn:new Date(Date.now()+600000),reservadoEn:new Date(),reservadoPorSessionId:'synthetic-owner'}})
  try{
    await test('adapter uses the same schema for raw SQL and model queries',async()=>{const [r]=await a.$queryRaw`SELECT current_schema() s`;assert.equal(r.s,'reservation_fixture')})
    await test('expiration clears SQL JSON null and guest cart; stale guard is idempotent',async()=>{
      const p=await seed();await a.carritoItem.create({data:{productoId:p.id,sessionId:'synthetic-owner'}})
      const future=new Date(Date.now()+1200000)
      assert.equal(await a.$transaction(tx=>service.expireOne(tx,p,future)),true)
      assert.equal(await a.$transaction(tx=>service.expireOne(tx,p,future)),false)
      const [r]=await a.$queryRaw`SELECT reserva_politica IS NULL cleared FROM productos WHERE id=${p.id}`
      assert.equal(r.cleared,true);assert.equal(await a.carritoItem.count({where:{productoId:p.id}}),0)
      assert.equal((await a.producto.findUnique({where:{id:p.id}})).estado,'disponible')
    })
    await test('transaction rollback preserves product and guest cart',async()=>{
      const p=await seed();await a.carritoItem.create({data:{productoId:p.id,sessionId:'synthetic-owner'}})
      await assert.rejects(a.$transaction(async tx=>{await tx.carritoItem.deleteMany({where:{productoId:p.id}});await tx.producto.update({where:{id:p.id},data:{estado:'vendido'}});throw new Error('rollback fixture')}),/rollback fixture/)
      assert.equal(await a.carritoItem.count({where:{productoId:p.id}}),1);assert.equal((await a.producto.findUnique({where:{id:p.id}})).estado,'reservado')
    })
    await test('real reservation service pauses and resumes under Serializable',async()=>{
      const p=await seed();assert.equal((await service.pauseReservations(p.id)).pausado,true)
      const paused=await a.producto.findUnique({where:{id:p.id}});assert.equal(paused.reservaExpiraEn,null);assert.ok(paused.reservaSaldoMs>0)
      assert.equal((await service.pauseReservations(p.id)).pausado,false)
      assert.ok((await a.producto.findUnique({where:{id:p.id}})).reservaExpiraEn instanceof Date)
    })
    await test('payment confirmation updates stock and removes cart atomically',async()=>{
      const p=await seed();await a.carritoItem.create({data:{productoId:p.id,sessionId:'synthetic-owner'}})
      await service.adminTransition(p.id,'confirmar')
      const after=await a.producto.findUnique({where:{id:p.id}});assert.equal(after.estado,'vendido');assert.equal(after.stock,0);assert.equal(await a.carritoItem.count({where:{productoId:p.id}}),0)
    })
    await test('driver maps PostgreSQL unique violations to P2002',async()=>{const p=await seed();await assert.rejects(a.producto.create({data:{id:p.id,nombre:'Duplicate',precio:1}}),e=>e.code==='P2002')})
    await test('real serialization conflict maps to P2034',async()=>{
      const p=await seed();let read,committed
      const ready=new Promise(resolve=>{read=resolve}),commit=new Promise(resolve=>{committed=resolve})
      const operation=b.$transaction(async tx=>{await tx.producto.findUnique({where:{id:p.id}});read();await commit;await tx.producto.update({where:{id:p.id},data:{precio:3}})},{isolationLevel:'Serializable',timeout:15000})
      const rejected=assert.rejects(operation,e=>e.code==='P2034')
      await ready;await a.producto.update({where:{id:p.id},data:{precio:2}});committed();await rejected
    })
  }finally{await Promise.all([a.$disconnect(),b.$disconnect()])}
}
main().catch(error=>{console.error(error);process.exitCode=1})
