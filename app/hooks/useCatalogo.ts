'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Producto } from '../components/ProductoCard'

const LIMITE = 6
export type CatalogoInicial = {
  categoria: string
  productos: Producto[]
  pagination: { hasMore: boolean }
}
type Estado = {
  categoria: string | null
  productos: Producto[]
  pagina: number
  cargando: boolean
  cargandoMas: boolean
  hasMore: boolean
  error: string | null
}
type Solicitud = {
  categoria: string
  activa: boolean
  ocupada: boolean
  paginaCompletada: number
  hasMore: boolean
  error: boolean
  controller?: AbortController
}
const inicial = (categoria: string | null): Estado => ({
  categoria, productos: [], pagina: 0, cargando: true, cargandoMas: false, hasMore: false, error: null,
})

export function useCatalogo(categoria: string | null, inicialRecibido: CatalogoInicial | null = null) {
  const [estado, setEstado] = useState<Estado>(() => inicial(categoria))
  const vigente = useRef<Solicitud | null>(null)
  const inicialConsumido = useRef<CatalogoInicial | null>(null)
  const observerTarget = useRef<HTMLDivElement>(null)
  // Reset during render when the input changes, before committing stale cards.
  if (estado.categoria !== categoria) setEstado(inicial(categoria))

  const solicitar = useCallback((solicitud: Solicitud, reintentar = false) => {
    if (!solicitud.activa || solicitud.ocupada || (solicitud.error && !reintentar)) return
    if (solicitud.paginaCompletada > 0 && !solicitud.hasMore) return
    // Lock synchronously, before React renders or another observer callback arrives.
    solicitud.ocupada = true
    solicitud.error = false
    const pagina = solicitud.paginaCompletada + 1
    const controller = new AbortController()
    solicitud.controller = controller
    void fetch(`/api/productos/publico?page=${pagina}&limit=${LIMITE}&categoria=${encodeURIComponent(solicitud.categoria)}`, {
      cache: 'no-store', signal: controller.signal,
    }).then(async res => {
      if (!res.ok) throw new Error('Catalog request failed')
      const data = await res.json()
      if (!Array.isArray(data.productos) || typeof data.pagination?.hasMore !== 'boolean') throw new Error('Invalid catalog response')
      return data
    }).then(data => {
      if (!solicitud.activa || vigente.current !== solicitud) return
      solicitud.paginaCompletada = pagina
      solicitud.hasMore = data.pagination.hasMore
      setEstado(prev => {
        const productos = pagina === 1 ? [] : prev.productos
        const ids = new Set(productos.map(producto => producto.id))
        const nuevos = (data.productos as Producto[]).filter(producto => {
          if (ids.has(producto.id)) return false
          ids.add(producto.id)
          return true
        })
        return { categoria: solicitud.categoria, productos: [...productos, ...nuevos], pagina,
          cargando: false, cargandoMas: false, hasMore: solicitud.hasMore, error: null }
      })
    }).catch(() => {
      if (!solicitud.activa || vigente.current !== solicitud) return
      solicitud.error = true
      setEstado(prev => ({ ...prev, cargando: false, cargandoMas: false,
        error: pagina === 1 ? 'No se pudieron cargar los productos.' : 'No se pudieron cargar más productos.' }))
    }).finally(() => {
      solicitud.ocupada = false
    })
  }, [])

  useEffect(() => {
    if (categoria === null) return
    const solicitud: Solicitud = { categoria, activa: true, ocupada: false, paginaCompletada: 0, hasMore: true, error: false }
    vigente.current = solicitud
    if (inicialRecibido && inicialRecibido.categoria === categoria && inicialConsumido.current !== inicialRecibido) {
      inicialConsumido.current = inicialRecibido
      solicitud.paginaCompletada = 1
      solicitud.hasMore = inicialRecibido.pagination.hasMore
      const ids = new Set<number>()
      const productos = inicialRecibido.productos.filter(producto => {
        if (ids.has(producto.id)) return false
        ids.add(producto.id)
        return true
      })
      setEstado({ categoria, productos, pagina: 1, cargando: false, cargandoMas: false,
        hasMore: solicitud.hasMore, error: null })
    } else void solicitar(solicitud)
    return () => {
      solicitud.activa = false
      solicitud.controller?.abort()
      if (vigente.current === solicitud) vigente.current = null
    }
  }, [categoria, solicitar, inicialRecibido])

  const cargarSiguiente = useCallback((reintentar = false) => {
    const solicitud = vigente.current
    if (!solicitud || !solicitud.activa || solicitud.ocupada || (solicitud.error && !reintentar)) return
    if (solicitud.paginaCompletada > 0 && !solicitud.hasMore) return
    setEstado(prev => ({ ...prev, cargando: solicitud.paginaCompletada === 0,
      cargandoMas: solicitud.paginaCompletada > 0, error: null }))
    void solicitar(solicitud, reintentar)
  }, [solicitar])

  // Do not display the previous category while its effect is being cleaned up.
  const actual = estado.categoria === categoria ? estado : inicial(categoria)
  useEffect(() => {
    if (actual.cargando || actual.cargandoMas || actual.error || !actual.hasMore) return
    const target = observerTarget.current
    const observer = new IntersectionObserver(entries => {
      const solicitud = vigente.current
      if (entries.some(entry => entry.isIntersecting) && solicitud && solicitud.paginaCompletada > 0) cargarSiguiente()
    }, { threshold: 0.1 })
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [actual.cargando, actual.cargandoMas, actual.error, actual.hasMore, categoria, cargarSiguiente])

  const reintentar = useCallback(() => {
    cargarSiguiente(true)
  }, [cargarSiguiente])

  return { ...actual, observerTarget, reintentar }
}
