import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { identity, cartOwner, accessResponse } from '@/lib/api-identity'

const headers = { 'Cache-Control': 'private, no-store' }

// The current cookie/session determines ownership; no caller-supplied owner IDs.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: rawId } = await params
    const productoId = Number(rawId)
    if (!/^[0-9]+$/.test(rawId) || !Number.isInteger(productoId) || productoId <= 0 || productoId > 2147483647) {
      return NextResponse.json({ error: 'Producto inválido' }, { status: 400, headers })
    }
    const actor = await identity()
    const item = await prisma.carritoItem.findFirst({
      where: { productoId, ...cartOwner(actor) }, select: { id: true },
    })
    return NextResponse.json({ enCarrito: item !== null }, { headers })
  } catch (error) {
    const denied = accessResponse(error)
    if (denied) {
      denied.headers.set('Cache-Control', headers['Cache-Control'])
      return denied
    }
    return NextResponse.json({ error: 'Error al consultar el carrito' }, { status: 500, headers })
  }
}
