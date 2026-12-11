import { reservationTiming } from '@/lib/reserva-policy'
import { prisma } from '@/lib/prisma'
import { catalogPage } from '@/lib/catalogo-publico'

// Shared public DTO: never include private reservation/customer fields.
export async function catalogResponse(categoria: string, page: number, limit: number, offset: number) {
    const { productosRaw, total } = await prisma.$transaction(
      tx => catalogPage(tx, categoria, limit, offset),
      { isolationLevel: 'RepeatableRead' }
    )
    const productos = productosRaw.map(({ createdAt, reservaPolitica, reservaExpiraEn, reservaPausada, reservaSaldoMs, ...producto }) => {
      void createdAt
      return { ...producto, reservaTiempo: reservationTiming({ ...producto, reservaPolitica, reservaExpiraEn, reservaPausada, reservaSaldoMs }) }
    })
    return { productos, pagination: {
      page, limit, total, totalPages: Math.ceil(total / limit),
      hasMore: offset + productos.length < total
    } }
}
