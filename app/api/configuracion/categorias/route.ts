import { requireAdmin, accessResponse } from '@/lib/api-identity'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { catalogResponse } from '@/lib/catalogo-response'

const publicHeaders = { 'Cache-Control': 'no-store' }

// GET /api/configuracion/categorias - Obtener configuración de categorías
export async function GET(request?: Request) {
  try {
    const categorias = await prisma.configuracionCategoria.findMany({
      orderBy: { orden: 'asc' }
    })
    
    // Opt-in for the storefront; admin and existing consumers keep their contract.
    if (request && new URL(request.url).searchParams.get('incluirProductos') === '1') {
      const visibles = categorias.filter(cat => cat.visible)
      const primera = visibles.find(cat => cat.categoria === 'fimu') ?? visibles[0]
      if (primera) {
        try {
          const primeraPagina = await catalogResponse(primera.categoria, 1, 6, 0)
          return NextResponse.json(categorias.map(cat => cat === primera ? { ...cat, primeraPagina } : cat), { headers: publicHeaders })
        } catch {
          // A product failure must not turn a valid category list into maintenance.
          // The client falls back to its normal catalog request and explicit retry.
        }
      }
    }
    return NextResponse.json(categorias, { headers: publicHeaders })
  } catch (error) {
    const denied = accessResponse(error)
    if (denied) return denied
    console.error('Error al obtener configuración de categorías:', error)
    return NextResponse.json(
      { error: 'Error al obtener configuración' },
      { status: 500, headers: publicHeaders }
    )
  }
}

// PUT /api/configuracion/categorias - Actualizar visibilidad de categoría
export async function PUT(request: Request) {
  try {
    await requireAdmin()

    const body = await request.json()
    const { categoria, visible } = body

    if (!categoria || visible === undefined) {
      return NextResponse.json(
        { error: 'Categoría y visible son requeridos' },
        { status: 400 }
      )
    }

    const config = await prisma.configuracionCategoria.update({
      where: { categoria },
      data: { visible }
    })

    return NextResponse.json(config)
  } catch (error) {
    const denied = accessResponse(error)
    if (denied) return denied
    console.error('Error al actualizar configuración:', error)
    return NextResponse.json(
      { error: 'Error al actualizar configuración' },
      { status: 500 }
    )
  }
}
