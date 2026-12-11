/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs'), vm = require('node:vm'), ts = require('typescript')

// Execute the actual submit handler with in-memory HTTP and UI boundaries.
// No application imports, providers, environment files or database connections.
const source = ts.createSourceFile('admin.tsx', fs.readFileSync('app/admin/page.tsx', 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
let handler
function visit(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(source) === 'handleSubmit') handler = node.initializer.getText(source)
  ts.forEachChild(node, visit)
}
visit(source)
assert.ok(handler)
const compiled = ts.transpileModule(`globalThis.submit = ${handler}`, { compilerOptions: { target: ts.ScriptTarget.ES2020 } }).outputText

function fixture(editingId, results) {
  const calls = [], alerts = [], busy = []
  let resets = 0, refreshes = 0, prevented = 0
  const draft = { nombre: 'Synthetic product', descripcion: 'Unsaved draft', precio: '12.50', stock: '1', imagenUrl: '', imagenes: [{ url: 'https://example.invalid/photo.jpg', orden: 0, esPrincipal: true }], categoria: 'fimu' }
  const context = vm.createContext({
    ...draft, editingId,
    fetch: async (url, options) => {
      calls.push({ url, method: options.method, body: JSON.parse(options.body) })
      const next = results.shift()
      if (next instanceof Error) throw next
      assert.equal(typeof next, 'number')
      // Unexpected/HTML error bodies must not be parsed or displayed.
      return { ok: next >= 200 && next < 300, status: next, json() { throw new Error('Body must not be consumed') } }
    },
    setGuardando: value => busy.push(value), setAlertConfig: value => alerts.push(value),
    resetForm: () => { resets++ }, fetchProductos: () => { refreshes++; return Promise.resolve() },
  })
  vm.runInContext(compiled, context)
  return { calls, alerts, busy, draft, submit: () => context.submit({ preventDefault() { prevented++ } }), stats: () => ({ resets, refreshes, prevented }) }
}

for (const editingId of [null, 42]) {
  const mode = editingId ? 'edit' : 'create'
  for (const status of [400, 403, 500]) test(`${mode}: HTTP ${status} preserves draft and permits retry`, async () => {
    const f = fixture(editingId, [status, 200])
    await f.submit()
    assert.deepEqual(f.stats(), { resets: 0, refreshes: 0, prevented: 1 })
    assert.equal(f.alerts.length, 1); assert.equal(f.alerts[0].type, 'error')
    assert.match(f.alerts[0].message, /conservaron/)
    assert.deepEqual(f.busy, [true, false])
    await f.submit()
    assert.deepEqual(f.calls[1], f.calls[0], 'Retry submits the same draft and target')
    assert.deepEqual(f.stats(), { resets: 1, refreshes: 1, prevented: 2 })
    assert.equal(f.alerts[1].type, 'success')
    assert.deepEqual(f.busy, [true, false, true, false])
  })
  test(`${mode}: network failure keeps draft and does not claim success`, async () => {
    const f = fixture(editingId, [new Error('Synthetic network failure'), 200])
    await f.submit()
    assert.deepEqual(f.stats(), { resets: 0, refreshes: 0, prevented: 1 })
    assert.equal(f.alerts[0].type, 'error')
    assert.match(f.alerts[0].message, /No se pudo confirmar/)
    assert.deepEqual(f.busy, [true, false])
    await f.submit()
    assert.deepEqual(f.calls[1], f.calls[0])
    assert.equal(f.alerts[1].type, 'success')
  })
  test(`${mode}: successful save preserves request contract and resets only after confirmation`, async () => {
    const f = fixture(editingId, [editingId ? 200 : 201])
    await f.submit()
    assert.equal(f.calls[0].method, editingId ? 'PUT' : 'POST')
    assert.equal(f.calls[0].url, editingId ? '/api/productos/42' : '/api/productos')
    assert.deepEqual(f.calls[0].body, { ...f.draft, precio: 12.5, stock: 1 })
    assert.deepEqual(f.stats(), { resets: 1, refreshes: 1, prevented: 1 })
    assert.equal(f.alerts[0].type, 'success')
    assert.match(f.alerts[0].message, editingId ? /actualizado/ : /creado/)
    assert.deepEqual(f.busy, [true, false])
  })
}
