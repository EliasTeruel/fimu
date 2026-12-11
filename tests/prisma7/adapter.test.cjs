/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { adapterOptions, createPrismaAdapter } = require('../../lib/prisma-adapter.cjs')
test('pool bounds and search path agree with requested schema, without connecting', () => {
  const { pool, schema } = adapterOptions('postgresql://synthetic:synthetic@localhost/lab?schema=fixture&host=/pgsocket&connection_limit=1&connect_timeout=9&pool_timeout=3&pgbouncer=true')
  assert.equal(schema,'fixture');assert.equal(pool.max,1);assert.equal(pool.connectionTimeoutMillis,3000)
  const url = new URL(pool.connectionString)
  assert.equal(url.searchParams.get('host'),'/pgsocket')
  assert.equal(url.searchParams.get('options'),'-c search_path=fixture')
  for (const key of ['schema','connection_limit','connect_timeout','pool_timeout','pgbouncer']) assert.equal(url.searchParams.has(key),false)
})
test('default pool is finite and TLS settings are preserved', () => {
  const { pool, schema } = adapterOptions('postgresql://synthetic@localhost/lab?sslmode=verify-full')
  assert.equal(pool.max,5);assert.equal(pool.connectionTimeoutMillis,5000);assert.equal(pool.idleTimeoutMillis,10000)
  assert.equal(schema,'public');assert.equal(new URL(pool.connectionString).searchParams.get('sslmode'),'verify-full')
  assert.equal(Object.hasOwn(pool,'ssl'),false)
  assert.ok(createPrismaAdapter('postgresql://synthetic@localhost/lab'))
})
test('invalid configuration fails without echoing credentials', () => {
  for (const value of [undefined,'secret-value','https://synthetic:private@localhost','postgresql://u:private@localhost/db?connection_limit=0','postgresql://u:private@localhost/db?schema=a;DROP']) {
    assert.throws(()=>adapterOptions(value), error => !error.message.includes('private') && !error.message.includes('secret-value'))
  }
})
