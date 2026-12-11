import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from './lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  // This endpoint has its own constant-time bearer-secret authentication.
  if (request.nextUrl.pathname === '/api/cron/reservas') return NextResponse.next()
  // These GET handlers return only public data and do not read identity/cookies.
  // Keep exact paths and methods: category writes and private products need auth.
  if (request.method === 'GET' && (
    request.nextUrl.pathname === '/api/productos/publico' ||
    request.nextUrl.pathname === '/api/configuracion/categorias'
  )) return NextResponse.next()
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
