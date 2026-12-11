import { NextResponse } from 'next/server'
import { catalogPagination } from '@/lib/catalogo-publico'

import { catalogResponse } from '@/lib/catalogo-response'

const headers = { 'Cache-Control': 'no-store' }

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const pagination = catalogPagination(searchParams)
    if (!pagination) {
      return NextResponse.json({ error: 'Parámetros inválidos' }, { status: 400, headers })
    }
    const { page, limit, offset } = pagination
    const categoria = searchParams.get('categoria') || 'fimu'
    return NextResponse.json(await catalogResponse(categoria, page, limit, offset), { headers })
  } catch {
    return NextResponse.json({ error: 'Error al obtener productos' }, { status: 500, headers })
  }
}
