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
      createdAt: true
    }
  })
  const byId = new Map(details.map(producto => [producto.id, producto]))
  type CatalogImage = { id: number; url: string; esPrincipal: boolean; orden: number }
  // LIMIT is applied in PostgreSQL per product, not after fetching the whole relation.
  // Keep the existing orden contract; equal orden values have no defined tie order.
  const images = await tx.$queryRaw<Array<CatalogImage & { productoId: number }>>`
    SELECT image.id, image.url, image."esPrincipal", image.orden, image."productoId"
    FROM unnest(${ids.map(row => row.id)}::integer[]) AS page(id)
    CROSS JOIN LATERAL (
      SELECT id, url, "esPrincipal", orden, "productoId"
      FROM producto_imagenes
      WHERE "productoId" = page.id
      ORDER BY orden ASC
      LIMIT 3
    ) AS image
    ORDER BY image."productoId", image.orden ASC
  `
  const imagesByProduct = new Map<number, CatalogImage[]>()
  for (const { productoId, ...image } of images) {
    const group = imagesByProduct.get(productoId) ?? []
    group.push(image)
    imagesByProduct.set(productoId, group)
  }
  const productosRaw = ids.map(({ id }) => {
    const producto = byId.get(id)
    if (!producto) throw new Error('Incomplete catalog snapshot')
    return { ...producto, imagenes: imagesByProduct.get(id) ?? [] }
  })
  return { productosRaw, total }
}
