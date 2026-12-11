/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness. */
const { test, describe } = require('node:test')
const assert = require('node:assert/strict')
const { NOW, POLICY, CATEGORIES, PUBLIC_KEYS, PARAMETER_CASES, product, picture,
  catalog, parameterRows, harness: currentHarness, targetOracle, assertTargetTrace } = require('./fixtures/e03-catalogo.cjs')
const harness = options => currentHarness({ ...options, baseline: true })
const ids = body => body.productos.map(p => p.id)

describe('A. BASELINE HISTÓRICO E03.2 — fuente congelada, no contrato de ruta nueva', () => {
  test('páginas, grupos, fechas, total y proyección completa', async () => {
    const h = harness()
    for (const [page, expected, more] of [[1, [4, 2, 9], true], [2, [8, 6, 7], true], [3, [11, 5], false], [4, [], false]]) {
      const { response, body } = await h.get(`page=${page}&limit=3`)
      assert.equal(response.status, 200)
      assert.deepEqual(ids(body), expected)
      assert.deepEqual(Object.keys(body).sort(), ['pagination', 'productos'])
      assert.deepEqual(body.pagination, { page, limit: 3, total: 8, totalPages: 3, hasMore: more })
      for (const p of body.productos) assert.deepEqual(Object.keys(p).sort(), PUBLIC_KEYS)
    }
    const { body } = await h.get('limit=1')
    assert.deepEqual(body.productos[0], { id: 4, nombre: 'Sintético 4', descripcion: 'Descripción 4', precio: 12.5,
      estado: '', categoria: 'fimu', imagenUrl: '/synthetic/fallback-4.png',
      imagenes: [{ id: 41, url: '/synthetic/image-41.png', esPrincipal: false, orden: 1 },
        { id: 42, url: '/synthetic/image-42.png', esPrincipal: true, orden: 2 }], reservaTiempo: null })
  })

  test('empates preservan el orden recibido, no imponen id DESC', async () => {
    for (const [rows, expected] of [[catalog(), [4, 2, 9, 8]], [catalog().reverse(), [4, 9, 2, 8]]]) {
      const { body } = await harness({ rows }).get('limit=4')
      assert.deepEqual(ids(body), expected)
    }
  })

  const categories = [...CATEGORIES.map(c => c.categoria), 'accesorios', 'no-configurada-con-producto', 'inexistente', '']
  for (const categoria of categories) test(`categoría literal ${JSON.stringify(categoria)}`, async () => {
    const rows = categories.filter(c => c && !['vacia', 'inexistente'].includes(c))
      .map((c, index) => product(index + 100, { categoria: c }))
    const h = harness({ rows })
    const { response, body } = await h.get(`categoria=${encodeURIComponent(categoria)}`)
    const selected = rows.filter(p => p.categoria === (categoria || 'fimu'))
    assert.equal(response.status, 200)
    assert.deepEqual(ids(body), selected.map(p => p.id))
    assert.deepEqual(body.pagination, { page: 1, limit: 20, total: selected.length, totalPages: selected.length ? 1 : 0, hasMore: false })
    assert.deepEqual(h.calls.map(c => c.method), ['findMany', 'count'])
    assert.equal(h.denied.length, 0) // No configuracionCategoria/identity lookup is performed.
  })

  test('categoría no se recorta, normaliza ni interpreta como SQL', async () => {
    const categoria = "ñ'; SELECT synthetic --"
    const h = harness({ rows: [product(1, { categoria })] })
    assert.deepEqual(ids((await h.get(`categoria=${encodeURIComponent(categoria)}`)).body), [1])
    assert.equal(h.calls[0].args.where.categoria, categoria)
    assert.deepEqual(ids((await h.get(`categoria=${encodeURIComponent(' ' + categoria)}`)).body), [])
  })

  for (const [name, query, page, limit, expected, totalPages, hasMore] of PARAMETER_CASES) {
    test(`parámetros: ${name} (caracterización, no validación estricta)`, async () => {
      const h = harness({ rows: parameterRows() })
      const { response, body } = await h.get(query)
      assert.equal(response.status, 200)
      assert.deepEqual(ids(body), expected)
      assert.deepEqual(body.pagination, { page, limit, total: 3, totalPages, hasMore })
      assert.equal(h.calls.length, 2, 'invalid values still query the current baseline')
    })
  }

  test('imágenes principales, secundarias, principal tardía y fallback sin descargar', async () => {
    const { body } = await harness().get()
    const byId = new Map(body.productos.map(p => [p.id, p]))
    assert.deepEqual(byId.get(4).imagenes.map(i => i.id), [41, 42])
    assert.equal(byId.get(4).imagenes[1].esPrincipal, true)
    assert.deepEqual(byId.get(2).imagenes.map(i => i.id), [21, 22, 23])
    assert.equal(byId.get(2).imagenes.some(i => i.esPrincipal), false, 'known limitation: principal 24 excluded')
    assert.deepEqual(byId.get(9).imagenes, [])
    assert.equal(byId.get(9).imagenUrl, '/synthetic/fallback-9.png')
    assert.deepEqual(byId.get(8).imagenes, [])
    assert.equal(byId.get(8).imagenUrl, null)
    for (const p of body.productos) for (const img of p.imagenes) {
      assert.deepEqual(Object.keys(img).sort(), ['esPrincipal', 'id', 'orden', 'url'])
    }
  })

  test('empate en orden de imagen tampoco tiene desempate adicional', async () => {
    const { body } = await harness({ rows: [product(1, { imagenes: [picture(1, 0), picture(9, 0, true)] })] }).get()
    assert.deepEqual(body.productos[0].imagenes.map(i => i.id), [1, 9])
  })

  const cases = [
    ['futura', {}, 1800000, null, null],
    ['vencida', { reservaExpiraEn: new Date(NOW - 1) }, 0, null, null],
    ['vence ahora', { reservaExpiraEn: new Date(NOW) }, 0, null, null],
    ['manual incluso vencida', { reservaPausada: true, reservaSaldoMs: 42000, reservaExpiraEn: new Date(NOW - 1) }, 42000, 'manual', null],
    ['automática', { reservaPolitica: { ...POLICY, pausaAutomaticaHabilitada: true }, reservaExpiraEn: new Date(NOW + 7200000) }, 3600000, 'automatica', '2026-10-27T13:00:00.000Z'],
    ['legacy', { reservaPolitica: { algoritmo: 1 } }, 0, 'revision', null],
    ['sin expiración', { reservaExpiraEn: null }, 0, 'revision', null],
    ['manual sin saldo', { reservaPausada: true, reservaSaldoMs: null }, 0, 'revision', null],
  ]
  for (const [name, changes, remainingMs, pause, resumesAt] of cases) test(`reserva ${name}: helper real, reloj fijo`, async () => {
    const reserved = product(1, { estado: 'reservado', reservaPolitica: POLICY, reservaExpiraEn: new Date(NOW + 1800000), ...changes })
    const h = harness({ rows: [reserved, product(2, { createdAt: new Date('2020-01-01') })] })
    const { body } = await h.get()
    assert.deepEqual(ids(body), [2, 1], 'expiry never reclassifies reserved product as available')
    assert.equal(body.productos[1].estado, 'reservado')
    assert.equal(body.productos[0].reservaTiempo, null)
    assert.deepEqual(body.productos[1].reservaTiempo, { serverNow: '2026-10-27T12:00:00.000Z',
      expiresAt: reserved.reservaExpiraEn?.toISOString() ?? null, remainingMs, pause, resumesAt,
      policy: name === 'legacy' ? null : reserved.reservaPolitica })
    assert.equal(h.denied.length, 0)
  })

  test('política serializada excluye campos extra y proyección excluye datos privados', async () => {
    const h = harness({ rows: [product(1, { estado: 'reservado', reservaPolitica: { ...POLICY, secretoSintetico: 'PRIVATE_EXTRA' }, reservaExpiraEn: new Date(NOW + 1000) })] })
    const { body } = await h.get()
    assert.deepEqual(Object.keys(body.productos[0]).sort(), PUBLIC_KEYS)
    assert.deepEqual(body.productos[0].reservaTiempo.policy, POLICY)
    assert.ok(!JSON.stringify(body).includes('PRIVATE'))
    for (const field of ['compradorInfo', 'reservadoPorSessionId', 'reservadoPorUsuarioId', 'stock', 'reservaVersion']) {
      assert.equal(h.calls[0].args.select[field], undefined)
    }
  })

  test('invitado, no-store, ninguna cookie o proveedor y volumen global confirmado', async () => {
    const h = harness()
    const { response, body } = await h.get('limit=1')
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('Cache-Control'), 'no-store')
    assert.equal(response.headers.get('set-cookie'), null)
    assert.equal(body.productos.length, 1)
    assert.equal(h.calls[0].materialized, 8, 'known DB01 baseline, NOT target detail bound')
    assert.deepEqual(h.calls.map(c => c.method), ['findMany', 'count'])
    assert.deepEqual(h.denied, [])
    assert.deepEqual(h.imports, ['jsbi', '@js-temporal/polyfill', '@/lib/reserva-policy', 'next/server', '@/lib/prisma'])
  })

  for (const fail of ['findMany', 'count']) test(`error controlado de ${fail}`, async () => {
    const { response, body } = await harness({ fail }).get()
    assert.equal(response.status, 500)
    assert.deepEqual(body, { error: 'Error al obtener productos' })
    assert.equal(response.headers.get('cache-control'), null, 'current error response lacks explicit no-store')
    assert.ok(!JSON.stringify(body).includes('SYNTHETIC_DATABASE_DETAIL'))
  })

  test('count y lista pueden discrepar: no hay snapshot compartido garantizado', async () => {
    const { body } = await harness({ rows: parameterRows(), countOverride: 4 }).get()
    assert.deepEqual(ids(body), [1, 2, 3])
    assert.equal(body.pagination.total, 4)
    assert.equal(body.pagination.hasMore, true)
  })

  test('cambio de estado entre páginas puede repetir y omitir IDs', async () => {
    const rows = [1, 2, 3, 4].map((id, i) => product(id, { createdAt: new Date(Date.UTC(2026, 9, 4 - i)) }))
    assert.deepEqual(ids((await harness({ rows }).get('limit=2')).body), [1, 2])
    rows[0].estado = 'reservado'
    assert.deepEqual(ids((await harness({ rows }).get('page=2&limit=2')).body), [4, 1])
  })

  test('guardas fallan cerradas para red, entorno, require, SQL y escrituras', () => {
    const h = harness()
    for (const source of ['fetch("https://e03.invalid")', 'new WebSocket("wss://e03.invalid")', 'process.env', 'require("node:fs")']) {
      assert.throws(() => h.evaluate(source))
    }
    assert.throws(() => h.prisma.$queryRaw)
    assert.throws(() => h.prisma.producto.update)
    assert.throws(() => h.prisma.configuracionCategoria)
  })
})

describe('B. CONTRATO OBJETIVO E03 — oráculo y ruta E03.3 real simulada', () => {
  test('oráculo por rangos reproduce ejemplos literales y es independiente del orden de entrada', () => {
    for (const rows of [catalog(), catalog().reverse()]) {
      assert.deepEqual(targetOracle(rows, { limit: 3 }), { ids: [4, 9, 2], pagination: { page: 1, limit: 3, total: 8, totalPages: 3, hasMore: true } })
      assert.deepEqual(targetOracle(rows, { page: 2, limit: 3 }).ids, [8, 6, 7])
      assert.deepEqual(targetOracle(rows, { page: 3, limit: 3 }).ids, [11, 5])
      assert.deepEqual(targetOracle(rows, { page: 4, limit: 3 }), { ids: [], pagination: { page: 4, limit: 3, total: 8, totalPages: 3, hasMore: false } })
      assert.deepEqual(targetOracle(rows, { categoria: 'vacia' }).pagination, { page: 1, limit: 6, total: 0, totalPages: 0, hasMore: false })
    }
  })

  test('oráculo cubre 0/1/6/7/60 filas, empates y grupos sin duplicados', () => {
    for (const size of [0, 1, 6, 7, 60]) {
      const rows = Array.from({ length: size }, (_, i) => product(i + 1, { estado: i % 2 ? 'vendido' : 'disponible' }))
      const actual = []
      for (let page = 1; page <= Math.ceil(size / 6) + 1; page++) actual.push(...targetOracle(rows, { page }).ids)
      const available = [], other = []
      for (let id = size; id >= 1; id--) (id % 2 ? available : other).push(id)
      assert.deepEqual(actual, [...available, ...other])
      assert.equal(new Set(actual).size, size)
    }
  })

  test('diferencia deliberada observable: el baseline no cumple el desempate objetivo', async () => {
    const { body } = await harness().get('limit=3')
    assert.deepEqual(ids(body), [4, 2, 9])
    assert.deepEqual(targetOracle(catalog(), { limit: 3 }).ids, [4, 9, 2])
    assert.notDeepEqual(ids(body), targetOracle(catalog(), { limit: 3 }).ids)
  })

  function traceFixture() {
    const strings = ['SELECT id FROM productos WHERE categoria = ', ' LIMIT ', ' OFFSET ', '']
    strings.raw = [...strings]
    return { isolationLevel: 'RepeatableRead', transactionId: 'synthetic-tx', operations: [
      { kind: 'selection', transactionId: 'synthetic-tx', strings, values: ['colección-ñ', 2, 0] },
      { kind: 'count', transactionId: 'synthetic-tx' },
      { kind: 'details', transactionId: 'synthetic-tx', ids: [4, 9], materialized: 2 },
      { kind: 'images', transactionId: 'synthetic-tx', ids: [4, 9], materialized: 6 },
    ] }
  }
  const traceExpected = { categoria: 'colección-ñ', limit: 2, offset: 0, ids: [4, 9] }
  test('validador de requisitos futuros acepta trazas sintéticas acotadas, incluso página vacía', () => {
    assertTargetTrace(traceFixture(), traceExpected)
    const empty = traceFixture()
    empty.operations.pop()
    empty.operations.pop()
    assertTargetTrace(empty, { ...traceExpected, ids: [] })
  })
  for (const [name, mutate] of [
    ['aislamiento débil', trace => { trace.isolationLevel = 'ReadCommitted' }],
    ['detalle fuera de transacción', trace => { trace.operations[2].transactionId = 'outside' }],
    ['interpolación insegura', trace => { trace.operations[0].strings[0] += 'colección-ñ' }],
    ['parámetros incorrectos', trace => { trace.operations[0].values[1] = 99 }],
    ['demasiados detalles', trace => { trace.operations[2].materialized = 8 }],
    ['N+1', trace => { trace.operations.push({ ...trace.operations[2] }) }],
    ['IDs ajenos', trace => { trace.operations[2].ids = [4, 777] }],
  ]) test(`validador rechaza ${name}; no ejecuta implementación futura`, () => {
    const trace = traceFixture()
    mutate(trace)
    assert.throws(() => assertTargetTrace(trace, traceExpected))
  })

  test('E03.3: ruta real coincide con oráculo en todas las páginas', async () => {
    for (const size of [0, 1, 6, 7, 60]) {
      const rows = Array.from({length:size}, (_,i) => product(i+1, {estado:i%2 ? 'vendido':'disponible'}))
      for (let page=1; page<=Math.ceil(size/6)+1; page++) {
        const { body } = await currentHarness({rows}).get(`page=${page}&limit=6`)
        const expected = targetOracle(rows,{page,limit:6})
        assert.deepEqual(ids(body),expected.ids)
        assert.deepEqual(body.pagination,expected.pagination)
      }
    }
  })
  test('E03.3: JSON público, imágenes y reservas iguales al baseline por ID', async () => {
    const before = (await harness().get()).body.productos.sort((a,b)=>a.id-b.id)
    const h = currentHarness()
    const after = (await h.get()).body.productos.sort((a,b)=>a.id-b.id)
    assert.deepEqual(after,before)
    assertTargetTrace(h.trace,{categoria:'fimu',limit:20,offset:0,ids:targetOracle(catalog(),{limit:20}).ids})
  })
  test('E03.3: SQL y RepeatableRead observados en implementación real simulada', async () => {
    const h = currentHarness()
    await h.get('limit=2')
    assertTargetTrace(h.trace,{categoria:'fimu',limit:2,offset:0,ids:[4,9]})
  })
  test('E03.3: validación rechaza prefijos con 400 y no-store', async () => {
    const h = currentHarness()
    const {response} = await h.get('page=2abc')
    assert.equal(response.status,400)
    assert.equal(response.headers.get('cache-control'),'no-store')
    assert.equal(h.calls.length,0)
  })
  test('E03.3: categorías sin configuración conservan filtro literal', async () => {
    for (const categoria of ['oculta','accesorios','colección-ñ','dinamica-2026','desconocida']) {
      const h = currentHarness({rows:[product(1,{categoria})]})
      assert.deepEqual(ids((await h.get('categoria='+encodeURIComponent(categoria))).body),[1])
      assert.deepEqual(h.denied,[])
    }
  })
})
