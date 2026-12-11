/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaPg } = require('@prisma/adapter-pg')

// Shared by the Next server and operational CJS scripts. Never loads .env.
function adapterOptions(connectionString) {
  let url
  try { url = new URL(connectionString) } catch { throw new Error('Invalid PostgreSQL configuration') }
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('Unsupported PostgreSQL protocol')
  const positive = (name, fallback) => {
    const value = url.searchParams.get(name)
    if (value === null) return fallback
    if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < 1) throw new Error(`Invalid PostgreSQL option: ${name}`)
    return Number(value)
  }
  const max = positive('connection_limit', 5)
  // pg uses one deadline for connection and pool acquisition: use the stricter bound.
  const connectionTimeoutMillis = Math.min(positive('connect_timeout', 5), positive('pool_timeout', 10)) * 1000
  const schema = url.searchParams.get('schema') || 'public'
  if (!/^[a-zA-Z_][a-zA-Z0-9_$]*$/.test(schema)) throw new Error('Unsupported PostgreSQL schema name')
  // Raw SQL and Prisma model queries must address the same schema.
  url.searchParams.set('options', [url.searchParams.get('options'), `-c search_path=${schema}`].filter(Boolean).join(' '))
  // Prisma engine options are not node-postgres pool options.
  for (const name of ['schema', 'connection_limit', 'connect_timeout', 'pool_timeout', 'pgbouncer']) url.searchParams.delete(name)
  return { pool: { connectionString: url.toString(), max, connectionTimeoutMillis, idleTimeoutMillis: 10000 }, schema }
}
function createPrismaAdapter(connectionString) {
  const { pool, schema } = adapterOptions(connectionString)
  return new PrismaPg(pool, { schema })
}
module.exports = { createPrismaAdapter, adapterOptions }
