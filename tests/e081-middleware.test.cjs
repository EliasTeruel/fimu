/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')

function harness({ user = null, fail = false, refresh = false } = {}) {
  let checks = 0
  const response = () => ({ kind: 'next', cookies: { values: [], set(...value) { this.values.push(value) } } })
  const NextResponse = { next: response, redirect: url => ({ kind: 'redirect', url: url.href }) }
  const createServerClient = (_url, _key, { cookies }) => ({ auth: { getUser: async () => {
    checks++
    if (fail) throw Error('synthetic auth unavailable')
    if (refresh) cookies.setAll([{ name: 'synthetic-auth', value: 'refreshed', options: { httpOnly: true } }])
    return { data: { user } }
  } } })
  function load(file, dependencies) {
    const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText
    const exports = {}
    new Function('exports', 'require', 'process', code)(exports, name => {
      assert.ok(Object.hasOwn(dependencies, name), `Unexpected import ${name}`)
      return dependencies[name]
    }, { env: { NEXT_PUBLIC_SUPABASE_URL: 'http://synthetic.invalid', NEXT_PUBLIC_SUPABASE_ANON_KEY: 'synthetic' } })
    return exports
  }
  const session = load('lib/supabase/middleware.ts', { '@supabase/ssr': { createServerClient }, 'next/server': { NextResponse } })
  const middleware = load('middleware.ts', { './lib/supabase/middleware': session, 'next/server': { NextResponse } }).middleware
  function request(path, method = 'GET') {
    const url = new URL(path, 'http://synthetic.invalid')
    return { method, nextUrl: { pathname: url.pathname, clone: () => new URL(url) }, cookies: {
      getAll: () => user ? [{ name: 'synthetic-auth', value: 'signed-in' }] : [],
      values: [], set(...args) { this.values.push(args) },
    } }
  }
  return { middleware, session, request, checks: () => checks }
}

for (const path of ['/api/productos/publico?page=2', '/api/configuracion/categorias?incluirProductos=1']) {
  for (const user of [null, { id: 'synthetic-user' }]) {
    test(`public GET ${path}, ${user ? 'signed in' : 'guest'}: auth calls 1 -> 0`, async () => {
      const h = harness({ user })
      await h.session.updateSession(h.request(path))
      assert.equal(h.checks(), 1)
      const result = await h.middleware(h.request(path))
      assert.equal(result.kind, 'next')
      assert.equal(h.checks(), 1, 'optimized request adds zero auth calls')
      assert.deepEqual(result.cookies.values, [])
    })
  }
  test(`public GET ${path} does not depend on Auth availability`, async () => {
    const h = harness({ fail: true })
    assert.equal((await h.middleware(h.request(path))).kind, 'next')
    assert.equal(h.checks(), 0)
  })
}

for (const [path, method] of [
  ['/api/configuracion/categorias', 'PUT'], ['/api/configuracion/categorias', 'POST'],
  ['/api/productos/publico', 'POST'], ['/api/productos/publico', 'HEAD'],
  ['/api/productos', 'GET'], ['/api/productos/publico/extra', 'GET'],
  ['/api/configuracion/categorias/extra', 'GET'], ['/api/carrito/count', 'GET'],
  ['/api/usuarios', 'GET'], ['/', 'GET'], ['/login', 'GET'],
]) test(`${method} ${path} retains session handling`, async () => {
  const h = harness({ user: { id: 'synthetic-user' }, refresh: true })
  const req = h.request(path, method)
  const result = await h.middleware(req)
  assert.equal(h.checks(), 1)
  assert.equal(result.kind, 'next')
  assert.deepEqual(req.cookies.values, [['synthetic-auth', 'refreshed']])
  assert.deepEqual(result.cookies.values, [['synthetic-auth', 'refreshed', { httpOnly: true }]])
})

test('anonymous admin still redirects to login', async () => {
  const h = harness()
  assert.deepEqual(await h.middleware(h.request('/admin/ventas')), { kind: 'redirect', url: 'http://synthetic.invalid/login' })
  assert.equal(h.checks(), 1)
})
test('signed-in admin path still checks session; role remains the layout responsibility', async () => {
  const h = harness({ user: { id: 'synthetic-user' } })
  assert.equal((await h.middleware(h.request('/admin'))).kind, 'next')
  assert.equal(h.checks(), 1)
})
test('cron preserves its independent bearer authentication boundary', async () => {
  const h = harness({ fail: true })
  assert.equal((await h.middleware(h.request('/api/cron/reservas', 'POST'))).kind, 'next')
  assert.equal(h.checks(), 0)
})
