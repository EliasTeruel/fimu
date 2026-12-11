import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { reservationTiming } from '@/lib/reserva-policy'

const headers = { 'Cache-Control': 'no-store' }

// Public, identical projection for guests and administrators. Never include owners.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await params
    const id = Number(rawId)
    if (!/^[0-9]+$/.test(rawId) || !Number.isInteger(id) || id <= 0 || id > 2147483647) {
      return NextResponse.json({ error: 'Producto inválido' }, { status: 400, headers })
    }
    const product = await prisma.producto.findUnique({
      where: { id },
      select: {
        id: true, estado: true, precio: true, stock: true,
        reservaPolitica: true, reservaExpiraEn: true, reservaPausada: true, reservaSaldoMs: true,
      },
    })
    if (!product) return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404, headers })
    return NextResponse.json({
      id: product.id, estado: product.estado, precio: product.precio, stock: product.stock,
      reservaTiempo: reservationTiming(product),
    }, { headers })
  } catch {
    return NextResponse.json({ error: 'Error al obtener disponibilidad' }, { status: 500, headers })
  }
}
