'use client'

import Link from "next/link"
import { useEffect, useState, useCallback } from "react"
import ProductoModal from "./components/ProductoModal"
import ProductoSkeleton from "./components/ProductoSkeleton"
import ProductoCard, { Producto } from "./components/ProductoCard"
import ProductoGrid from "./components/ProductoGrid"
import MantenimientoScreen from "./components/MantenimientoScreen"
import Navbar from "./components/Navbar"
import Spinner from "./components/Spinner"
import { useCatalogo, type CatalogoInicial } from "./hooks/useCatalogo"
import { getSessionId } from "@/lib/session"

export default function Home() {
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null)
  const [modalAbierto, setModalAbierto] = useState(false)
  const [cantidadCarrito, setCantidadCarrito] = useState(0)
  const [revisionCarrito, setRevisionCarrito] = useState(0)
  const [categoriaActual, setCategoriaActual] = useState('fimu')
  const [categoriasVisibles, setCategoriasVisibles] = useState<Array<{
    categoria: string
    nombreMostrar: string
    icono: string | null
  }>>([])
  const [categoriasCargadas, setCategoriasCargadas] = useState(false)
  const [errorCategorias, setErrorCategorias] = useState(false)
  const [revisionCategorias, setRevisionCategorias] = useState(0)
  const [catalogoInicial, setCatalogoInicial] = useState<CatalogoInicial | null>(null)
  const { productos, cargando, cargandoMas, error, observerTarget, reintentar } = useCatalogo(
    categoriasCargadas && categoriasVisibles.length > 0 ? categoriaActual : null, catalogoInicial
  )

  useEffect(() => {
    let activo = true
    const controller = new AbortController()
    async function cargarContador() {
      try {
        const sessionId = await getSessionId()
        if (!activo) return
        const res = await fetch(`/api/carrito/count?sessionId=${encodeURIComponent(sessionId)}`, {
          cache: 'no-store', signal: controller.signal,
        })
        if (!res.ok) return
        const data = await res.json()
        if (activo) setCantidadCarrito(data.count)
      } catch {
        // Keep the last known count; identity is retried by the next cart operation.
      }
    }
    void cargarContador()
    return () => { activo = false; controller.abort() }
  }, [revisionCarrito])

  useEffect(() => {
    let activo = true
    const controller = new AbortController()
    async function cargarCategorias() {
      try {
        const res = await fetch('/api/configuracion/categorias?incluirProductos=1', { cache: 'no-store', signal: controller.signal })
        if (!res.ok) throw new Error('Categories request failed')
        const data = await res.json()
        const visibles = data.filter((cat: { visible: boolean }) => cat.visible)
        if (!activo) return
        const primera = visibles.find((cat: { categoria: string }) => cat.categoria === 'fimu') ?? visibles[0]
        const pagina = primera?.primeraPagina
        setCatalogoInicial(Array.isArray(pagina?.productos) && typeof pagina?.pagination?.hasMore === 'boolean'
          ? { categoria: primera.categoria, productos: pagina.productos, pagination: pagina.pagination } : null)
        setCategoriasVisibles(visibles)
        setCategoriaActual(actual => visibles.some((cat: { categoria: string }) => cat.categoria === actual)
          ? actual : visibles[0]?.categoria ?? 'fimu')
        setCategoriasCargadas(true)
        setErrorCategorias(false)
      } catch {
        if (activo) setErrorCategorias(true)
      }
    }
    void cargarCategorias()
    return () => { activo = false; controller.abort() }
  }, [revisionCategorias])

  const abrirModal = useCallback((producto: Producto) => {
    setProductoSeleccionado(producto)
    setModalAbierto(true)
  }, [])

  const cerrarModal = useCallback(() => {
    setModalAbierto(false)
    setProductoSeleccionado(null)
    setRevisionCarrito(value => value + 1)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Usar componente Navbar reutilizable */}
      <Navbar cantidadCarrito={cantidadCarrito} />

      {/* Main Content con padding-top para compensar el header fijo */}
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bg-white" style={{ paddingTop: '120px' }}>
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center text-black uppercase tracking-wider border-b-2 border-black pb-4 font-title">
            Tienda de ropa vintage, retro y segunda mano
          </h2>
          
          {/* Botones de Categoría */}
          {categoriasVisibles.length > 1 && (
            <div className="mb-8">
              {categoriasVisibles
                .filter((cat) => cat.categoria !== categoriaActual)
                .map((cat) => (
                <button
                  key={cat.categoria}
                  onClick={() => {
                    setCategoriaActual(cat.categoria)
                  }}
                  className="catalog-control w-full py-8 text-white font-bold transition-all hover:bg-gray-800 relative uppercase tracking-widest text-lg border-black font-title"
                  style={{
                    backgroundColor: cat.categoria === 'perchero' ? '#ffc3e5' : '#D1ECFF',
                    color: cat.categoria === 'perchero' ? '#85104e' : '#1F0354'
                  }}
                >
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-base">
                      {cat.categoria === 'fimu' 
                        ? 'VER COLECCIÓN FIMU'
                        : 'VER PERCHERO'
                      }
                    </span>
                    <span className="text-xs tracking-normal font-body">
                      {cat.categoria === 'fimu'
                        ? 'Piezas únicas · Estilo propio'
                        : 'Looks vintage · Segunda mano'
                      }
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
          
          <div className="text-center text-sm text-gray-600 space-y-1 font-body">
            <p className="uppercase tracking-wide">Entregas zona sur • Envíos a todo el país</p>
            <p className="uppercase tracking-wide">Ropa vintage, retro y segunda mano</p>
            <p className="uppercase tracking-wide">💫Te llevarás joyitas unicas💫
</p>
            <p className="uppercase tracking-wide">👉🏽No se hacen cambios ni devoluciones
</p>
          </div>
  
        </div>

        <div role="status" className="sr-only">
          {!errorCategorias && cargando ? 'Cargando productos...' : cargandoMas ? 'Cargando mas productos...' : ''}
        </div>

        {/* Modo Mantenimiento - Si no hay categorías visibles */}
        {errorCategorias ? (
          <div role="alert" className="text-center py-8 text-black">
            <p>No se pudieron cargar las categorías.</p>
            <button className="catalog-control mt-3 min-h-11 px-3 underline" onClick={() => setRevisionCategorias(value => value + 1)}>Reintentar categorías</button>
          </div>
        ) : categoriasCargadas && categoriasVisibles.length === 0 ? (
          <MantenimientoScreen />
        ) : cargando ? (
          /* Skeletons de carga */
          <ProductoGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap={4}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ProductoSkeleton key={i} />
            ))}
          </ProductoGrid>
        ) : error && productos.length === 0 ? null : productos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg" style={{ color: '#5E18EB' }}>
              No hay productos disponibles aún.
            </p>
            <Link
              href="/admin"
              className="mt-4 inline-block hover:opacity-80 transition-opacity"
              style={{ color: '#1F0354' }}
            >
              Ir al panel de administración para agregar productos
            </Link>
          </div>
        ) : (
          <ProductoGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap={4}>
            {productos.map((producto, index) => (
              <ProductoCard
                key={producto.id}
                producto={producto}
                index={index}
                onClick={abrirModal}
                showStock={false}
              />
            ))}
          </ProductoGrid>
        )}

        {error && (
          <div role="alert" className="text-center py-8 text-black">
            <p>{error}</p>
            <button className="catalog-control mt-3 min-h-11 px-3 underline" onClick={reintentar}>Reintentar productos</button>
          </div>
        )}

        {/* Indicador de carga para scroll infinito */}
        {cargandoMas && (
          <div aria-hidden="true" className="flex justify-center py-8">
            <div className="flex items-center gap-2 font-body text-black">
              <Spinner size="md" color="#000000" />
              <span>Cargando más productos...</span>
            </div>
          </div>
        )}

        {/* Elemento observador para scroll infinito */}
        <div ref={observerTarget} className="h-4" />
      </main>

      {/* Modal de Detalle de Producto */}
      {productoSeleccionado && (
        <ProductoModal
          producto={productoSeleccionado}
          isOpen={modalAbierto}
          onClose={cerrarModal}
        />
      )}

      {/* Footer */}
      <footer className="border-t mt-12" style={{ backgroundColor: '#1F0354' }}>
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm" style={{ color: '#D1ECFF' }}>
            Fimu Vintage - Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
