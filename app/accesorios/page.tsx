'use client'

import { useState, useCallback } from "react"
import ProductoModal from "../components/ProductoModal"
import ProductoSkeleton from "../components/ProductoSkeleton"
import ProductoCard, { Producto } from "../components/ProductoCard"
import ProductoGrid from "../components/ProductoGrid"
import Navbar from "../components/Navbar"
import Spinner from "../components/Spinner"
import { useCatalogo } from "../hooks/useCatalogo"

export default function AccesoriosPage() {
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null)
  const [modalAbierto, setModalAbierto] = useState(false)
  const { productos, cargando, cargandoMas, error, observerTarget, reintentar } = useCatalogo('accesorios')

  const abrirModal = useCallback((producto: Producto) => {
    setProductoSeleccionado(producto)
    setModalAbierto(true)
  }, [])

  const cerrarModal = useCallback(() => {
    setModalAbierto(false)
    setProductoSeleccionado(null)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8" style={{ paddingTop: '120px' }}>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-2 font-title uppercase tracking-wide text-black">
            ✨ Accesorios Vintage ✨
          </h2>
          <p className="font-body text-gray-700">
            Encuentra los mejores accesorios vintage y retro
          </p>
        </div>

        <div role="status" className="sr-only">
          {cargando ? 'Cargando productos...' : cargandoMas ? 'Cargando mas productos...' : ''}
        </div>

        {cargando ? (
          // Skeletons de carga
          <ProductoGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap={4}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ProductoSkeleton key={i} />
            ))}
          </ProductoGrid>
        ) : error && productos.length === 0 ? null : productos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg font-body text-gray-700">
              No hay accesorios disponibles aún.
            </p>
          </div>
        ) : (
          // Grid de productos - COMPONENTE REUTILIZABLE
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
      <footer className="border-t mt-12 bg-black">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-body text-white">
            Fimu Vintage - Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
