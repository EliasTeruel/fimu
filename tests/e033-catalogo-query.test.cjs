/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness. */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { harness, product, catalog, targetOracle, assertTargetTrace, PARAMETER_CASES, NOW, POLICY } = require('./fixtures/e03-catalogo.cjs')
for (const [name, query] of PARAMETER_CASES) {
  if (['ausentes','vacíos','válidos','fuera de rango','repetidos primera ocurrencia'].includes(name)) continue
  test(`strict parameters reject ${name} before transaction`, async()=>{
    const h=harness()
    const {response,body}=await h.get(query)
    assert.equal(response.status,400)
    assert.deepEqual(body,{error:'Parámetros inválidos'})
    assert.equal(response.headers.get('cache-control'),'no-store')
    assert.deepEqual(h.calls,[])
    assert.equal(h.trace.isolationLevel,undefined)
  })
}
for(const query of ['limit=101','page=9007199254740991&limit=2','page=%20','limit=%2B1','page=1.0','limit=0x10']) test(`reject bounds/grammar ${query}`,async()=>{
  const h=harness()
  assert.equal((await h.get(query)).response.status,400)
  assert.equal(h.calls.length,0)
})
for(const [query,page,limit] of [
  ['',1,20],['page=&limit=',1,20],['limit=100',1,100],
  ['page=2&page=bad&limit=1&limit=bad',2,1],['page=&page=bad&limit=&limit=bad',1,20],
  ['page=0002&limit=01',2,1],['page=9007199254740991&limit=1',Number.MAX_SAFE_INTEGER,1],['page=100001&limit=1',100001,1]
]) test(`accepted parameters ${query}`,async()=>{
  const {response,body}=await harness().get(query)
  assert.equal(response.status,200)
  assert.equal(body.pagination.page,page)
  assert.equal(body.pagination.limit,limit)
  assert.equal(response.headers.get('cache-control'),'no-store')
})
test('SQL preserves literal Unicode, whitespace and injection-like categories',async()=>{
  for(const categoria of ["ñ'; SELECT synthetic --",' colección-ñ ','oculta','accesorios']){
    const h=harness({rows:[product(1,{categoria})]})
    const {body}=await h.get('categoria='+encodeURIComponent(categoria))
    assert.deepEqual(body.productos.map(p=>p.id),[1])
    assertTargetTrace(h.trace,{categoria,limit:20,offset:0,ids:[1]})
    assert.deepEqual(h.calls[1].args.where,{categoria})
  }
})
test('category default, first occurrence and unknown category',async()=>{
  for(const query of ['','categoria=','categoria=fimu&categoria=accesorios']){
    const {body}=await harness().get(query)
    assert.equal(body.pagination.total,8)
    assert.ok(body.productos.every(p=>p.categoria==='fimu'))
  }
  const {body}=await harness().get('categoria=inexistente')
  assert.deepEqual(body.productos,[])
  assert.equal(body.pagination.total,0)
})
test('all pages restore SQL order despite reversed details; bounded batch and empty-page count',async()=>{
  for(const rows of [catalog(),catalog().reverse()]) for(let page=1;page<=4;page++){
    const h=harness({rows})
    const {body}=await h.get(`page=${page}&limit=3`)
    const expected=targetOracle(rows,{page,limit:3})
    assert.deepEqual(body.productos.map(p=>p.id),expected.ids)
    assert.deepEqual(body.pagination,expected.pagination)
    assertTargetTrace(h.trace,{categoria:'fimu',limit:3,offset:(page-1)*3,ids:expected.ids})
    assert.deepEqual(h.calls.map(c=>c.method),expected.ids.length?['$queryRaw','count','findMany','$queryRaw']:['$queryRaw','count'])
  }
})
test('large synthetic category materializes only limit details',async()=>{
  const h=harness({rows:Array.from({length:1000},(_,i)=>product(i+1))})
  const {body}=await h.get('limit=6')
  assert.equal(body.pagination.total,1000)
  assert.deepEqual(body.productos.map(p=>p.id),[1000,999,998,997,996,995])
  assert.equal(h.calls.find(c=>c.method==='findMany').materialized,6)
})
for(const changes of [{},{reservaExpiraEn:new Date(NOW-1)},{reservaExpiraEn:new Date(NOW)},
  {reservaPausada:true,reservaSaldoMs:42000,reservaExpiraEn:new Date(NOW-1)},
  {reservaPolitica:{...POLICY,pausaAutomaticaHabilitada:true},reservaExpiraEn:new Date(NOW+7200000)},
  {reservaPolitica:{algoritmo:1}},{reservaExpiraEn:null},{reservaPausada:true,reservaSaldoMs:null}
]) test(`reservation timing after transaction preserves baseline: ${JSON.stringify(changes)}`,async()=>{
  const rows=[product(1,{estado:'reservado',reservaPolitica:POLICY,reservaExpiraEn:new Date(NOW+1800000),...changes}),product(2)]
  const before=(await harness({rows,baseline:true}).get()).body
  const after=(await harness({rows}).get()).body
  assert.deepEqual(after,before)
  assert.deepEqual(after.productos.map(p=>p.id),[2,1])
})
for(const fail of ['$transaction','$queryRaw','count','findMany','images']) test(`safe failure ${fail}`,async()=>{
  const h=harness({fail})
  const {response,body}=await h.get()
  assert.equal(response.status,500)
  assert.deepEqual(body,{error:'Error al obtener productos'})
  assert.equal(response.headers.get('cache-control'),'no-store')
  assert.deepEqual(h.logs,[])
})
test('closed loader denies providers, environment and root reads',()=>{
  const h=harness()
  for(const source of ['fetch("https://e03.invalid")','process.env','require("node:fs")']) assert.throws(()=>h.evaluate(source))
  assert.throws(()=>h.prisma.producto)
  assert.throws(()=>h.prisma.$queryRaw)
})
