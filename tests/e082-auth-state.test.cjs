/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs'), ts = require('typescript')
const deferred = () => { let resolve, reject; const promise = new Promise((a, b) => { resolve = a; reject = b }); return { promise, resolve, reject } }
const tick = () => new Promise(resolve => setImmediate(resolve))
const A = { id: 'user-a' }, B = { id: 'user-b' }
const code = ts.transpileModule(fs.readFileSync('lib/auth-session-sync.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText
function fixture() {
  const initial = deferred(), states = [], calls = []
  let listener, unsubscribed = 0
  const client = { auth: {
    getUser: () => initial.promise,
    onAuthStateChange: callback => { listener = callback; return { data: { subscription: { unsubscribe() { unsubscribed++ } } } } },
  } }
  const exports = {}
  new Function('exports', 'fetch', 'AbortController', code)(exports, (url, options) => {
    const d = deferred(); calls.push({ url, options, ...d }); return d.promise
  }, AbortController)
  const sync = exports.startAuthSync(client, state => states.push(state))
  return { initial, states, calls, sync, last: () => states.at(-1), unsubscribed: () => unsubscribed,
    event: user => listener(user ? 'SIGNED_IN' : 'SIGNED_OUT', user ? { user } : null),
    resolveInitial: user => initial.resolve({ data: { user }, error: null }),
    role: (index, value, ok = true) => calls[index].resolve({ ok, json: async () => ({ isAdmin: value }) }),
  }
}
test('initial guest needs no role request and finishes loading', async () => {
  const f = fixture(); f.resolveInitial(null); await tick()
  assert.equal(f.calls.length, 0); assert.deepEqual(f.last(), { user: null, isAdmin: false, loading: false })
})
test('overlapping startup and same-user event share one no-store request', async () => {
  const f = fixture(); f.resolveInitial(A); await tick(); f.event(A)
  assert.equal(f.calls.length, 1); assert.equal(f.calls[0].options.cache, 'no-store')
  f.role(0, true); await tick(); assert.deepEqual(f.last(), { user: A, isAdmin: true, loading: false })
})
test('auth event wins over a late initial user lookup', async () => {
  const f = fixture(); f.event(B); f.resolveInitial(A); await tick()
  assert.equal(f.calls.length, 1); assert.match(f.calls[0].url, /user-b$/)
  f.role(0, false); await tick(); assert.equal(f.last().user, B)
})
test('sign-out aborts role lookup and ignores transport completing anyway', async () => {
  const f = fixture(); f.event(A); f.event(null)
  assert.equal(f.calls[0].options.signal.aborted, true)
  f.role(0, true); await tick(); assert.deepEqual(f.last(), { user: null, isAdmin: false, loading: false })
})
test('changing identity drops previous admin state immediately and ignores old response', async () => {
  const f = fixture(); f.event(A); f.role(0, true); await tick()
  assert.equal(f.last().isAdmin, true)
  f.event(A); f.event(B)
  assert.equal(f.last().isAdmin, false); assert.equal(f.last().user, B)
  f.role(2, false); await tick(); f.role(1, true); await tick()
  assert.deepEqual(f.last(), { user: B, isAdmin: false, loading: false })
})
test('unmount stops subscription and ignores both outstanding requests', async () => {
  const f = fixture(); f.event(A); const count = f.states.length; f.sync.stop()
  assert.equal(f.unsubscribed(), 1); assert.ok(f.calls[0].options.signal.aborted)
  f.role(0, true); f.resolveInitial(B); await tick(); assert.equal(f.states.length, count)
})
test('explicit clear invalidates initial lookup even without a sign-out event', async () => {
  const f = fixture(); f.sync.clear(); f.resolveInitial(A); await tick()
  assert.equal(f.calls.length, 0); assert.equal(f.last().user, null)
})
for (const failure of ['http', 'network', 'invalid-role']) test(`role ${failure} defaults to non-admin and next event can retry`, async () => {
  const f = fixture(); f.event(A)
  if (failure === 'network') f.calls[0].reject(Error('synthetic'))
  else f.role(0, failure === 'invalid-role' ? 'true' : true, failure !== 'http')
  await tick(); assert.equal(f.last().isAdmin, false); assert.equal(f.last().loading, false)
  f.event(A); assert.equal(f.calls.length, 2); f.role(1, true); await tick(); assert.equal(f.last().isAdmin, true)
})
test('later same-user event revalidates completed role instead of caching forever', async () => {
  const f = fixture(); f.event(A); f.role(0, true); await tick()
  f.event(A); assert.equal(f.calls.length, 2); assert.equal(f.last().isAdmin, false)
  f.role(1, false); await tick(); assert.equal(f.last().isAdmin, false)
})
test('initial auth failure finishes as guest', async () => {
  const f = fixture(); f.initial.reject(Error('synthetic')); await tick()
  assert.deepEqual(f.last(), { user: null, isAdmin: false, loading: false })
})
