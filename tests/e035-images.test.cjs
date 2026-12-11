/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { harness, product, picture, assertTargetTrace } = require('./fixtures/e03-catalogo.cjs')

test('many images stay bounded per product without exposing the ownership column', async () => {
  const rows = [product(1, { imagenes: Array.from({length:120},(_,i)=>picture(i+1,120-i,i===0)) }), product(2)]
  const h = harness({rows})
  const {response,body} = await h.get('limit=2')
  assert.equal(response.status,200)
  assertTargetTrace(h.trace,{categoria:'fimu',limit:2,offset:0,ids:[2,1]})
  assert.deepEqual(body.productos[0].imagenes,[])
  assert.deepEqual(body.productos[1].imagenes.map(i=>i.id),[120,119,118])
  assert.equal(body.productos[1].imagenes.some(i=>i.esPrincipal),false,'Late principal remains excluded by the existing order contract')
  assert.ok(body.productos[1].imagenes.every(i=>!Object.hasOwn(i,'productoId')&&!Object.hasOwn(i,'privateImageField')))
  assert.equal(h.trace.operations.find(op=>op.kind==='images').materialized,3)
})

test('maximum page makes one images query with only selected product IDs', async () => {
  const rows=Array.from({length:150},(_,p)=>product(p+1,{imagenes:Array.from({length:12},(_,i)=>picture(p*12+i+1,i))}))
  const h=harness({rows})
  const {body}=await h.get('limit=100')
  assert.equal(body.productos.length,100)
  const operations=h.trace.operations.filter(op=>op.kind==='images')
  assert.equal(operations.length,1);assert.equal(operations[0].materialized,300)
  assert.deepEqual(operations[0].ids,body.productos.map(p=>p.id))
  assert.ok(body.productos.every(p=>p.imagenes.length===3))
})
