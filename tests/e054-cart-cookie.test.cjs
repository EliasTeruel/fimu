/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { fixture, request } = require('./helpers.cjs')

for (const user of [null, { id: 'synthetic-user' }]) {
  test(`modal POST without owner claims uses verified ${user ? 'user' : 'guest'} identity`, async () => {
    const f = fixture({ user })
    f.prisma.producto.findUnique = async () => ({ id: 1, estado: 'disponible' })
    let created
    f.prisma.carritoItem.create = async ({ data }) => {
      created = data
      return { ...data, producto: { compradorInfo: null, reservadoPorUsuarioId: null, reservadoPorSessionId: null } }
    }
    const response = await f.load('app/api/carrito/route.ts').POST(request('/api/carrito', 'POST', { productoId: 1, cantidad: 1 }))
    assert.equal(response.status, 201)
    assert.deepEqual(created, { productoId: 1, cantidad: 1, usuarioId: user ? 7 : null, sessionId: user ? null : f.sessionId })
  })
}
