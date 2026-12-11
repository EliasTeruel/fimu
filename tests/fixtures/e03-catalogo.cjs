/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness. */
/* Synthetic data and a closed loader; never import the application's Prisma client. */
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const { createContext, runInContext } = require('node:vm')
const { stripTypeScriptTypes } = require('node:module')

const ROOT = resolve(__dirname, '../..')
const NOW = Date.parse('2026-10-27T12:00:00.000Z')
const POLICY = Object.freeze({ duracionMinutos: 30, pausaAutomaticaHabilitada: false,
  pausaDesdeMinuto: 720, pausaHastaMinuto: 780, zonaHoraria: 'UTC', revision: 1, algoritmo: 2 })
const CATEGORIES = Object.freeze([
  { categoria: 'fimu', visible: true }, { categoria: 'oculta', visible: false },
  { categoria: 'colección-ñ', visible: true }, { categoria: 'dinamica-2026', visible: true },
  { categoria: 'vacia', visible: true },
]) // accesorios deliberately has no configuration row.
const PUBLIC_KEYS = ['id', 'nombre', 'descripcion', 'precio', 'imagenUrl', 'estado', 'categoria', 'imagenes', 'reservaTiempo'].sort()
const clone = value => structuredClone(value)
const json = value => JSON.parse(JSON.stringify(value))

function product(id, changes = {}) {
  return { id, nombre: `Sintético ${id}`, descripcion: `Descripción ${id}`, precio: 12.5,
    categoria: 'fimu', estado: 'disponible', createdAt: new Date('2026-10-20T00:00:00Z'),
    imagenUrl: `/synthetic/fallback-${id}.png`, imagenes: [], stock: 99,
    reservaPolitica: null, reservaExpiraEn: null, reservaPausada: false, reservaSaldoMs: null,
    compradorInfo: 'SYNTHETIC_PRIVATE', reservadoPorSessionId: 'SYNTHETIC_SESSION',
    reservadoPorUsuarioId: 999, reservaVersion: 42, ...changes }
}
const picture = (id, orden, esPrincipal = false) => ({ id, orden, esPrincipal,
  url: `/synthetic/image-${id}.png`, productoId: 999, privateImageField: 'SYNTHETIC_PRIVATE' })
function catalog() {
  return [
    product(11, { estado: 'vendido', createdAt: new Date('2026-10-10') }),
    product(2, { createdAt: new Date('2026-10-08'), imagenes: [picture(24, 4, true), picture(22, 2), picture(21, 1), picture(23, 3)] }),
    product(9, { createdAt: new Date('2026-10-08') }),
    product(4, { estado: '', createdAt: new Date('2026-10-09'), imagenes: [picture(42, 2, true), picture(41, 1)] }),
    product(7, { estado: 'reservado', createdAt: new Date('2026-10-11'), reservaPolitica: POLICY, reservaExpiraEn: new Date(NOW + 1800000) }),
    product(6, { estado: 'desconocido', createdAt: new Date('2026-10-12') }),
    product(8, { createdAt: new Date('2026-10-07'), imagenUrl: null }),
    product(5, { estado: 'reservado', createdAt: new Date('2026-10-06'), reservaPolitica: POLICY, reservaExpiraEn: new Date(NOW - 1) }),
  ]
}
const parameterRows = () => [1, 2, 3].map((id, i) => product(id, { createdAt: new Date(Date.UTC(2026, 9, 3 - i)) }))
// Literal observations expected from parseInt + slice + JSON, not a proposed validator.
const PARAMETER_CASES = [
  ['ausentes', '', 1, 20, [1, 2, 3], 1, false],
  ['vacíos', 'page=&limit=', 1, 20, [1, 2, 3], 1, false],
  ['válidos', 'page=2&limit=2', 2, 2, [3], 2, false],
  ['fuera de rango', 'page=9&limit=2', 9, 2, [], 2, false],
  ['page cero', 'page=0&limit=2', 0, 2, [], 2, true],
  ['page negativo', 'page=-1&limit=2', -1, 2, [1], 2, true],
  ['limit cero', 'limit=0', 1, 0, [], null, true],
  ['limit negativo', 'limit=-1', 1, -1, [1, 2], -3, true],
  ['page decimal', 'page=2.9&limit=1', 2, 1, [2], 3, true],
  ['limit decimal', 'limit=2.9', 1, 2, [1, 2], 2, true],
  ['page exponente', 'page=1e3&limit=1', 1, 1, [1], 3, true],
  ['limit exponente', 'limit=1e3', 1, 1, [1], 3, true],
  ['page prefijo', 'page=2abc&limit=1', 2, 1, [2], 3, true],
  ['limit prefijo', 'limit=2abc', 1, 2, [1, 2], 2, true],
  ['page NaN', 'page=abc', null, 20, [], 1, false],
  ['limit NaN', 'limit=abc', 1, null, [], null, false],
  ['page pierde precisión', 'page=9007199254740993&limit=1', 9007199254740992, 1, [], 3, false],
  ['limit pierde precisión', 'limit=9007199254740993', 1, 9007199254740992, [1, 2, 3], 1, false],
  ['page infinito', `page=${'9'.repeat(400)}`, null, 20, [], 1, false],
  ['limit infinito', `limit=${'9'.repeat(400)}`, 1, null, [], 0, false],
  ['espacios y signo', 'page=%20%2B2%20&limit=1', 2, 1, [2], 3, true],
  ['hexadecimal', 'page=0x2&limit=1', 2, 1, [2], 3, true],
  ['repetidos primera ocurrencia', 'page=2&page=1&limit=1&limit=3', 2, 1, [2], 3, true],
]

function closedObject(value, label, denied) {
  return new Proxy(value, { get(target, key) {
    if (Object.hasOwn(target, key)) return target[key]
    denied.push(`${label}.${String(key)}`)
    throw new Error(`E03 boundary denied: ${label}.${String(key)}`)
  } })
}

function harness({ rows = catalog(), fail = null, countOverride, now = NOW, baseline = false } = {}) {
  const data = clone(rows)
  const calls = [], denied = [], imports = [], logs = []
  let inTransaction = false
  const trace = { transactionId: 'synthetic-tx', operations: [] }
  const methods = {
    findMany: async args => {
      calls.push({ method: 'findMany', args: clone(args) })
      if (fail === 'findMany') throw new Error('SYNTHETIC_DATABASE_DETAIL')
      if (!baseline) {
        assert.ok(inTransaction)
        assert.deepEqual(Object.keys(args.where), ['id'])
        assert.deepEqual(Object.keys(args.where.id), ['in'])
        const matches = data.filter(p => args.where.id.in.includes(p.id)).reverse()
        calls.at(-1).materialized = matches.length
        trace.operations.push({ kind: 'details', transactionId: trace.transactionId, ids: clone(args.where.id.in), materialized: matches.length })
        assert.equal(args.select.imagenes, undefined, 'images must be bounded in SQL separately')
        return matches.map(p => Object.fromEntries(Object.entries(args.select).map(([key, selection]) => {
          if (key !== 'imagenes') { assert.equal(selection, true); return [key, clone(p[key])] }
          return [key, [...p.imagenes].sort((a,b) => a.orden-b.orden).slice(0,selection.take)
            .map(img => Object.fromEntries(Object.keys(selection.select).map(k => [k,img[k]])))]
        })))
      }
      assert.deepEqual(json(args.where), { categoria: args.where.categoria })
      assert.deepEqual(json(args.orderBy), { createdAt: 'desc' })
      assert.equal(args.skip, undefined, 'baseline has no product skip')
      assert.equal(args.take, undefined, 'baseline has no product take')
      const matches = data.filter(p => p.categoria === args.where.categoria)
        .sort((a, b) => b.createdAt - a.createdAt) // Stable input ties model ONE legal DB order.
      calls.at(-1).materialized = matches.length
      return matches.map(p => Object.fromEntries(Object.entries(args.select).map(([key, selection]) => {
        if (key !== 'imagenes') { assert.equal(selection, true); return [key, clone(p[key])] }
        assert.deepEqual(json(selection.orderBy), { orden: 'asc' })
        const images = [...p.imagenes].sort((a, b) => a.orden - b.orden).slice(0, selection.take)
        return [key, images.map(img => Object.fromEntries(Object.keys(selection.select).map(k => [k, img[k]])))]
      })))
    },
    count: async args => {
      calls.push({ method: 'count', args: clone(args) })
      if (!baseline) {
        assert.ok(inTransaction)
        trace.operations.push({ kind: 'count', transactionId: trace.transactionId })
      }
      if (fail === 'count') throw new Error('SYNTHETIC_DATABASE_DETAIL')
      return countOverride ?? data.filter(p => p.categoria === args.where.categoria).length
    },
  }
  const tx = closedObject({ producto: closedObject(methods, 'tx.producto', denied),
    $queryRaw: async (strings, ...values) => {
      assert.ok(inTransaction)
      calls.push({ method: '$queryRaw', strings: [...strings], values })
      if (fail === '$queryRaw') throw new Error('SYNTHETIC_DATABASE_DETAIL')
      assert.ok(Array.isArray(strings.raw), 'must be a tagged template')
      if (strings.join('').includes('CROSS JOIN LATERAL')) {
        assert.equal(values.length, 1)
        const selectedIds = [...values[0]]
        assert.match(strings.join(''), /FROM unnest\(.*::integer\[\]\)/s)
        assert.match(strings.join(''), /WHERE "productoId" = page.id\s+ORDER BY orden ASC\s+LIMIT 3/)
        if (fail === 'images') throw new Error('SYNTHETIC_DATABASE_DETAIL')
        const images = data.filter(p => selectedIds.includes(p.id)).flatMap(p => [...p.imagenes]
          .sort((a,b) => a.orden-b.orden).slice(0,3)
          .map(({id,url,esPrincipal,orden}) => ({id,url,esPrincipal,orden,productoId:p.id})))
        trace.operations.push({ kind: 'images', transactionId: trace.transactionId, ids: selectedIds, materialized: images.length })
        return images
      }
      assert.deepEqual([...strings], [
        '\n    SELECT id FROM productos\n    WHERE categoria = ',
        '\n    ORDER BY CASE WHEN estado = \'\' OR estado = \'disponible\' THEN 0 ELSE 1 END ASC,\n      "createdAt" DESC, id DESC\n    LIMIT ', ' OFFSET ', '\n  '
      ])
      trace.operations.push({ kind: 'selection', transactionId: trace.transactionId, strings, values })
      const [categoria, limit, offset] = values
      return data.filter(p => p.categoria === categoria).sort((a,b) => {
        const group = p => p.estado === '' || p.estado === 'disponible' ? 0 : 1
        return group(a)-group(b) || b.createdAt-a.createdAt || b.id-a.id
      }).slice(offset, offset+limit).map(p => ({ id: p.id }))
    }
  }, 'tx', denied)
  const prisma = closedObject(baseline ? { producto: closedObject(methods, 'producto', denied) } : {
    $transaction: async (callback, options) => {
      if (fail === '$transaction') throw new Error('SYNTHETIC_DATABASE_DETAIL')
      assert.equal(inTransaction, false)
      trace.isolationLevel = options.isolationLevel
      inTransaction = true
      try { return await callback(tx) } finally { inTransaction = false }
    }
  }, 'prisma', denied)
  class FrozenDate extends Date {
    constructor(...args) { super(...(args.length ? args : [now])) }
    static now() { return now }
  }
  const blocked = name => () => { denied.push(name); throw new Error(`E03 boundary denied: ${name}`) }
  const context = createContext({ Date: FrozenDate, URL,
    console: { log: (...args) => logs.push(args), error: (...args) => logs.push(args) },
    fetch: blocked('fetch'), WebSocket: blocked('WebSocket'), XMLHttpRequest: blocked('XMLHttpRequest'),
  }, { codeGeneration: { strings: false, wasm: false } })
  const run = (source, filename) => runInContext(source, context, { filename, timeout: 5000 })
  // Audited CommonJS closure: Temporal 0.5.1 -> jsbi 4.3.2 -> no dependencies.
  // No fallback to host require, no process/env/fs/network exposed to these modules.
  function library(path, allowed) {
    const mod = { exports: {} }
    const req = name => {
      imports.push(name)
      if (!Object.hasOwn(allowed, name)) return blocked(`require:${name}`)()
      return allowed[name]
    }
    run(`(function(require, module, exports) { ${readFileSync(resolve(ROOT, path), 'utf8')}\n})`, path)(req, mod, mod.exports)
    return mod.exports
  }
  const jsbi = library('node_modules/jsbi/dist/jsbi-cjs.js', {})
  const temporal = library('node_modules/@js-temporal/polyfill/dist/index.cjs', { jsbi })
  function loadSource(file, dependencies, exported, sourceOverride) {
    // Node's native type erasure only; no typescript package/compiler/typecheck/build.
    let source = stripTypeScriptTypes(sourceOverride ?? readFileSync(resolve(ROOT, file), 'utf8'))
    const bindings = {}
    source = source.replace(/^import \{ ([\w, ]+) \} from ['"]([^'"]+)['"]\s*;?$/gm, (_line, names, specifier) => {
      imports.push(specifier)
      assert.ok(Object.hasOwn(dependencies, specifier), `Unreviewed import: ${specifier}`)
      for (const name of names.split(',').map(s => s.trim())) {
        assert.ok(Object.hasOwn(dependencies[specifier], name), `Unreviewed binding: ${name}`)
        bindings[name] = dependencies[specifier][name]
      }
      return ''
    })
    source = source.replace(/^export (?=(?:async )?function |const )/gm, '')
    // Unrecognized imports/exports fail parsing. Dynamic import has no loader callback.
    return run(`(function(${Object.keys(bindings).join(',')}) { 'use strict';\n${source}\nreturn { ${exported} }; })`, file)(...Object.values(bindings))
  }
  const policy = loadSource('lib/reserva-policy.ts', { '@js-temporal/polyfill': temporal }, 'reservationTiming')
  const catalogHelper = baseline ? null : loadSource('lib/catalogo-publico.ts', {}, 'catalogPagination, catalogPage')
  const catalogResponse = baseline ? null : loadSource('lib/catalogo-response.ts', {
    '@/lib/prisma': { prisma }, '@/lib/catalogo-publico': catalogHelper,
    '@/lib/reserva-policy': { reservationTiming: value => {
      assert.equal(inTransaction, false, 'timing must run after transaction')
      return policy.reservationTiming(value)
    } },
  }, 'catalogResponse')
  const route = loadSource('app/api/productos/publico/route.ts', {
    '@/lib/reserva-policy': baseline ? policy : { reservationTiming: value => {
      assert.equal(inTransaction, false, 'timing must run after transaction')
      return policy.reservationTiming(value)
    } }, '@/lib/prisma': { prisma },
    ...(baseline ? {} : { '@/lib/catalogo-publico': catalogHelper, '@/lib/catalogo-response': catalogResponse }),
    'next/server': { NextResponse: { json: (body, options) => Response.json(body, options) } },
  }, 'GET', baseline ? BASELINE_SOURCE : undefined)
  return { calls, denied, imports, logs, prisma, trace, evaluate: source => run(source, 'e03-guard-probe'),
    async get(query = '') {
      // Request constructor is local; GET never calls fetch. No cookies/auth header.
      const response = await route.GET(new Request(`http://e03.invalid/api/productos/publico?${query}`))
      // A route catch must not turn a denied provider/import into an apparently valid 500 test.
      assert.deepEqual(denied, [], 'unexpected boundary access during GET')
      return { response, body: await response.json() }
    } }
}

// Independent order oracle: count predecessors in a partial order, then select ranks.
// Intentionally O(N²), no SQL, production helper, Array.sort or route comparator reuse.
function targetOracle(rows, { categoria = 'fimu', page = 1, limit = 6 } = {}) {
  assert.ok(Number.isSafeInteger(page) && page > 0)
  assert.ok(Number.isSafeInteger(limit) && limit > 0)
  const matches = rows.filter(p => p.categoria === categoria)
  const available = p => p.estado === 'disponible' || p.estado === '' || p.estado == null
  const precedes = (a, b) => {
    if (available(a) !== available(b)) return available(a)
    if (+a.createdAt !== +b.createdAt) return +a.createdAt > +b.createdAt
    return a.id > b.id
  }
  const offset = (page - 1) * limit
  const ids = []
  for (const p of matches) {
    const rank = matches.filter(other => precedes(other, p)).length
    if (rank >= offset && rank < offset + limit) ids[rank - offset] = p.id
  }
  return { ids, pagination: { page, limit, total: matches.length,
    totalPages: Math.ceil(matches.length / limit), hasMore: page * limit < matches.length } }
}

// Future implementation trace contract. Testing this validator is NOT testing SQL or isolation.
function assertTargetTrace(trace, { categoria, limit, offset, ids }) {
  assert.equal(trace.isolationLevel, 'RepeatableRead')
  assert.ok(trace.transactionId)
  assert.ok(trace.operations.every(op => op.transactionId === trace.transactionId))
  const selections = trace.operations.filter(op => op.kind === 'selection')
  assert.equal(selections.length, 1)
  const selection = selections[0]
  assert.ok(Array.isArray(selection.strings) && Array.isArray(selection.strings.raw))
  assert.deepEqual(selection.values, [categoria, limit, offset])
  assert.ok(!selection.strings.join('').includes(categoria), 'category must be a value, not SQL text')
  assert.equal(selection.strings.length, selection.values.length + 1)
  const details = trace.operations.filter(op => op.kind === 'details')
  assert.equal(details.length, ids.length ? 1 : 0, 'one bulk details read, never one per product')
  if (details.length) {
    assert.deepEqual(details[0].ids, ids)
    assert.ok(details[0].materialized <= limit)
    assert.equal(details[0].materialized, ids.length)
  }
  assert.equal(trace.operations.filter(op => op.kind === 'count').length, 1)
  const images = trace.operations.filter(op => op.kind === 'images')
  assert.equal(images.length, ids.length ? 1 : 0, 'one bounded images read, no N+1')
  if (images.length) {
    assert.deepEqual(images[0].ids, ids)
    assert.ok(images[0].materialized <= ids.length * 3)
  }
  assert.ok(trace.operations.every(op => ['selection', 'details', 'count', 'images'].includes(op.kind)))
}

module.exports = { NOW, POLICY, CATEGORIES, PUBLIC_KEYS, PARAMETER_CASES, product, picture,
  catalog, parameterRows, harness, targetOracle, assertTargetTrace }

// Frozen E03.2 route, retained only for historical characterization.
const BASELINE_SOURCE = "import { reservationTiming } from '@/lib/reserva-policy'\r\nimport { NextResponse } from 'next/server'\r\nimport { prisma } from '@/lib/prisma'\r\n\r\n// GET /api/productos/publico - Versión optimizada con paginación\r\nexport async function GET(request: Request) {\r\n  try {\r\n    const { searchParams } = new URL(request.url)\r\n    const page = parseInt(searchParams.get('page') || '1')\r\n    const limit = parseInt(searchParams.get('limit') || '20')\r\n    const categoria = searchParams.get('categoria') || 'fimu' // Default: fimu\r\n    const skip = (page - 1) * limit\r\n\r\n    console.log('🔍 [GET /api/productos/publico] Params:', { page, limit, categoria, skip })\r\n\r\n    // Filtro base por categoría\r\n    const whereClause = {\r\n      categoria: categoria\r\n    }\r\n\r\n    // Obtener todos los productos ordenados por disponibilidad\r\n    const [productosRaw, total] = await Promise.all([\r\n      prisma.producto.findMany({\r\n        where: whereClause,\r\n        select: {\r\n          id: true,\r\n          nombre: true,\r\n          descripcion: true,\r\n          precio: true,\r\n          imagenUrl: true,\r\n          estado: true,\r\n          reservaPolitica: true, reservaExpiraEn: true, reservaPausada: true, reservaSaldoMs: true,\r\n          categoria: true,\r\n          imagenes: {\r\n            select: {\r\n              id: true,\r\n              url: true,\r\n              esPrincipal: true,\r\n              orden: true\r\n            },\r\n            orderBy: { orden: 'asc' },\r\n            take: 3\r\n          },\r\n          createdAt: true\r\n        },\r\n        // Traer TODOS los productos de esta categoría para ordenar correctamente\r\n        orderBy: { createdAt: 'desc' }\r\n      }),\r\n      prisma.producto.count({ where: whereClause })\r\n    ])\r\n\r\n    // Ordenar: disponibles primero, luego por fecha\r\n    const productos = productosRaw\r\n      .sort((a, b) => {\r\n        // 1. Disponibles primero\r\n        const estadoA = !a.estado || a.estado === 'disponible' ? 0 : 1\r\n        const estadoB = !b.estado || b.estado === 'disponible' ? 0 : 1\r\n        if (estadoA !== estadoB) return estadoA - estadoB\r\n        \r\n        // 2. Luego por fecha (más recientes primero)\r\n        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()\r\n      })\r\n      .slice(skip, skip + limit)\r\n      .map(({ createdAt, reservaPolitica, reservaExpiraEn, reservaPausada, reservaSaldoMs, ...producto }) => {\r\n        void createdAt\r\n        return { ...producto, reservaTiempo: reservationTiming({ ...producto, reservaPolitica, reservaExpiraEn, reservaPausada, reservaSaldoMs }) }\r\n      }) // Remover createdAt del resultado\r\n    \r\n    console.log('📊 [GET /api/productos/publico] Total encontrados:', productosRaw.length)\r\n    console.log('📦 [GET /api/productos/publico] Productos paginados:', productos.length)\r\n    console.log('🔢 [GET /api/productos/publico] IDs devueltos:', productos.map(p => p.id))\r\n    \r\n    return NextResponse.json({\r\n      productos: productos, // Devolver TODOS los productos (no filtrar)\r\n      pagination: {\r\n        page,\r\n        limit,\r\n        total,\r\n        totalPages: Math.ceil(total / limit),\r\n        hasMore: skip + productos.length < total\r\n      }\r\n    }, {\r\n      headers: {\r\n        'Cache-Control': 'no-store'\r\n      }\r\n    })\r\n  } catch (error) {\r\n    console.error('Error al obtener productos públicos:', error)\r\n    return NextResponse.json(\r\n      { error: 'Error al obtener productos' },\r\n      { status: 500 }\r\n    )\r\n  }\r\n}\r\n"
