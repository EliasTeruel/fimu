import type { Prisma } from '@prisma/client'

// Only decimal digits are accepted; empty/absent values preserve the defaults.
export function catalogPagination(params: URLSearchParams) {
  const positive = (name: string, fallback: number) => {
    const raw = params.get(name)
    if (raw === null || raw === '') return fallback
    if (!/^[0-9]+$/.test(raw)) return null
    const value = Number(raw)
    return Number.isSafeInteger(value) && value > 0 ? value : null
  }
  const page = positive('page', 1)
  const limit = positive('limit', 20)
  if (page === null || limit === null || limit > 100) return null
  const offset = (page - 1) * limit
  return Number.isSafeInteger(offset) ? { page, limit, offset } : null
}

export async function catalogPage(tx: Prisma.TransactionClient, categoria: string, limit: number, offset: number) {
  // Physical names verified against schema.prisma. Request values are bound parameters.
  const ids = await tx.$queryRaw<Array<{ id: number }>>`
    SELECT id FROM productos
    WHERE categoria = ${categoria}
    ORDER BY CASE WHEN estado = '' OR estado = 'disponible' THEN 0 ELSE 1 END ASC,
      "createdAt" DESC, id DESC
    LIMIT ${limit} OFFSET ${offset}
  `
  const total = await tx.producto.count({ where: { categoria } })
  if (ids.length === 0) return { productosRaw: [], total }
  const details = await tx.producto.findMany({
    where: { id: { in: ids.map(row => row.id) } },
    select: {
      id: true,
      nombre: true,
      descripcion: true,
      precio: true,
      imagenUrl: true,
      estado: true,
      reservaPolitica: true, reservaExpiraEn: true, reservaPausada: true, reservaSaldoMs: true,
      categoria: true,
      imagenes: {
        select: {
          id: true,
          url: true,
          esPrincipal: true,
          orden: true
        },
        orderBy: { orden: 'asc' },
        take: 3
      },
      createdAt: true
    }
  })
  const byId = new Map(details.map(producto => [producto.id, producto]))
  const productosRaw = ids.map(({ id }) => {
    const producto = byId.get(id)
    if (!producto) throw new Error('Incomplete catalog snapshot')
    return producto
  })
  return { productosRaw, total }
}
