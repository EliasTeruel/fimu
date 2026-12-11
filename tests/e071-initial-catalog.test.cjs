/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { fixture, request } = require('./helpers.cjs')

function setup(categories, failProducts = false) {
  const h = fixture()
  h.prisma.configuracionCategoria.findMany = async () => categories
  let reads = 0
  h.prisma.$queryRaw = async () => { reads++; if (failProducts) throw Error('synthetic'); return [] }
  h.prisma.producto.count = async () => 0
  const get = h.load('app/api/configuracion/categorias/route.ts').GET
  return { h, get, reads: () => reads }
}
const cat = (categoria, visible = true) => ({ categoria, visible, nombreMostrar: categoria })
test('initial catalog selects visible fimu even when not first and uses no-store', async () => {
  const h = setup([cat('perchero'), cat('fimu')])
  const response = await h.get(request('/api/configuracion/categorias?incluirProductos=1'))
  assert.equal(response.headers.get('cache-control'), 'no-store')
  const body = await response.json()
  assert.equal(body[0].primeraPagina, undefined)
  assert.deepEqual(body[1].primeraPagina, { productos: [], pagination: { page: 1, limit: 6, total: 0, totalPages: 0, hasMore: false } })
  assert.equal(h.reads(), 1)
})
test('hidden fimu uses first visible category', async () => {
  const h = setup([cat('fimu', false), cat('perchero')])
  const body = await (await h.get(request('/?incluirProductos=1'))).json()
  assert.equal(body[0].primeraPagina, undefined)
  assert.ok(body[1].primeraPagina)
})
test('no visible category never queries products', async () => {
  const categories = [cat('fimu', false)]
  const h = setup(categories)
  assert.deepEqual(await (await h.get(request('/?incluirProductos=1'))).json(), categories)
  assert.equal(h.reads(), 0)
})
test('legacy categories request does not load products', async () => {
  const categories = [cat('fimu')], h = setup(categories)
  assert.deepEqual(await (await h.get(request('/api/configuracion/categorias'))).json(), categories)
  assert.equal(h.reads(), 0)
})
test('product failure keeps categories usable for client fallback', async () => {
  const categories = [cat('fimu')], h = setup(categories, true)
  const response = await h.get(request('/?incluirProductos=1'))
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), categories)
})
