'use client'

import { useState, useEffect, useRef } from 'react'
import ReservaClock from './ReservaClock'
import type { ReservationTiming } from '@/lib/reserva-policy'
import Spinner from './Spinner'
import Alert from './Alert'
import { getSessionId } from '@/lib/session'
import { productModalImage } from '@/lib/cloudinary-utils'

interface ProductoImagen {
  id: number
  url: string
  esPrincipal: boolean
  orden: number
}

interface Producto {
  id: number
  nombre: string
  descripcion: string | null
  precio: number
  stock: number
  imagenUrl: string | null
  imagenes?: ProductoImagen[]
  estado?: string
  reservaTiempo?: ReservationTiming | null
  reservadoEn?: Date | null
  compradorInfo?: string | null
  reservaPausada?: boolean
  pausadoEn?: Date | null
}

interface ProductoModalProps {
  producto: Producto
  isOpen: boolean
  onClose: () => void
}

const PLACEHOLDER = '/product-placeholder.svg'

// A keyed instance owns one image attempt; late events cannot settle another image.
function ImagenModal({ url, nombre, zoom = false }: { url?: string; nombre: string; zoom?: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<{ width: number; height: number; dpr: number } | null>(null)
  useEffect(() => {
    const element = frame.current
    if (!element) return
    const measure = () => {
      const { width, height } = element.getBoundingClientRect()
      const padding = zoom ? 0 : 32
      if (width <= padding || height <= padding) return
      const next = { width: width - padding, height: height - padding, dpr: window.devicePixelRatio || 1 }
      setBox(old => old?.width === next.width && old.height === next.height && old.dpr === next.dpr ? old : next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    window.addEventListener('resize', measure)
    return () => { observer.disconnect(); window.removeEventListener('resize', measure) }
  }, [zoom])
  const [estado, setEstado] = useState<'foto' | 'placeholder' | 'texto'>(
    url?.trim() && url !== PLACEHOLDER ? 'foto' : 'placeholder'
  )
  const [cargando, setCargando] = useState(true)
  const descripcion = `Sin fotografía disponible de ${nombre}`

  return (
    <div ref={frame} style={{ position: 'absolute', inset: 0 }}>
      {cargando && (
        <div role="status" aria-label="Cargando imagen" className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <Spinner size="lg" color="#000000" />
        </div>
      )}
      {estado === 'texto' ? (
        <div role="img" aria-label={descripcion} className="absolute inset-0 flex items-center justify-center p-4 text-gray-600">
          Sin fotografía disponible
        </div>
      ) : (estado !== 'foto' || box) ? (
        // Native img requests exactly the measured Cloudinary variant, without a second optimizer.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={estado}
          src={estado === 'foto' ? productModalImage(url!, box!.width, box!.height, box!.dpr, zoom) : PLACEHOLDER}
          alt={estado === 'foto' ? nombre : descripcion}
          className={zoom ? 'object-contain' : 'object-contain p-4'}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          loading="lazy"
          onLoad={() => setCargando(false)}
          onError={() => {
            setCargando(false)
            setEstado(estado === 'foto' ? 'placeholder' : 'texto')
          }}
        />
      ) : null}
    </div>
  )
}

export default function ProductoModal({ producto: initialProduct, isOpen, onClose }: ProductoModalProps) {
  const [producto, setProducto] = useState(initialProduct)
  const [source, setSource] = useState({ producto: initialProduct, isOpen })
  const [yaEnCarrito, setYaEnCarrito] = useState(false)
  useEffect(() => {
    if (!isOpen) return
    let stopped = false
    let controller: AbortController | null = null
    let timer: number | undefined
    let refreshOnReturn = false
    let detailLoaded = false
    let sessionReady = false
    const clearTimer = () => {
      window.clearTimeout(timer)
      timer = undefined
    }
    const refresh = async () => {
      if (stopped || document.hidden || controller) return
      clearTimer()
      const request = new AbortController()
      controller = request
      const active = () => !stopped && !request.signal.aborted && !document.hidden
      try {
        const suffix = detailLoaded ? '/disponibilidad' : ''
        const response = await fetch(`/api/productos/${initialProduct.id}${suffix}`, { cache: 'no-store', signal: request.signal })
        if (response.ok) {
          const data = await response.json()
          if (active() && data.id === initialProduct.id) {
            if (detailLoaded) {
              setProducto(current => ({ ...current, estado: data.estado, precio: data.precio,
                stock: data.stock, reservaTiempo: data.reservaTiempo }))
            } else {
              setProducto(data)
              detailLoaded = true
            }
          }
        } else if (response.status === 404 && active()) {
          // A deleted product must not remain actionable while the dialog is open.
          setProducto(current => ({ ...current, estado: 'no-disponible', reservaTiempo: null }))
        }
      } catch { /* Keep the last detail on failure; retry after the normal delay. */ }
      try {
        if (active()) {
          if (!sessionReady) {
            await getSessionId()
            sessionReady = true
          }
          if (active()) {
            const response = await fetch(`/api/carrito/estado/${initialProduct.id}`, { cache: 'no-store', signal: request.signal })
            if (response.ok) {
              const data = await response.json()
              if (active() && typeof data.enCarrito === 'boolean') setYaEnCarrito(data.enCarrito)
            } else if ((response.status === 401 || response.status === 403) && active()) {
              setYaEnCarrito(false)
              if (response.status === 401) sessionReady = false
            }
          }
        }
      } catch { /* A private-cart failure must not discard public availability. */ }
      finally {
        controller = null
        if (!stopped && !document.hidden) {
          if (refreshOnReturn) {
            refreshOnReturn = false
            void refresh()
          } else {
            timer = window.setTimeout(() => { void refresh() }, 10000)
          }
        }
      }
    }
    const onVisibilityChange = () => {
      clearTimer()
      if (document.hidden) {
        refreshOnReturn = false
        controller?.abort()
      } else if (controller) {
        // Wait for the aborted request to settle before starting another.
        refreshOnReturn = true
      } else {
        void refresh()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    void refresh()
    return () => {
      stopped = true
      clearTimer()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      controller?.abort()
    }
  }, [initialProduct, isOpen])
  const [imagenActual, setImagenActual] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [agregando, setAgregando] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [alertConfig, setAlertConfig] = useState<{ show: boolean; message: string; type: 'info' | 'success' | 'error' | 'warning'; title?: string } | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const zoomTriggerRef = useRef<HTMLButtonElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)
  const focusBeforeAlert = useRef<HTMLElement | null>(null)
  const previousLayer = useRef<'detail' | 'zoom' | 'alert'>('detail')
  const actionGeneration = useRef(0)
  const alertVisible = !!alertConfig?.show

  useEffect(() => {
    // A completed POST still belongs to its original product, even after closing.
    const generation = actionGeneration.current
    return () => { actionGeneration.current = generation + 1 }
  }, [isOpen, initialProduct.id])

  useEffect(() => {
    if (!isOpen) return
    const dialog = dialogRef.current
    if (!dialog) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const bodyOverflow = document.body.style.overflow
    const htmlOverflow = document.documentElement.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = bodyOverflow
      document.documentElement.style.overflow = htmlOverflow
      previousLayer.current = 'detail'
      focusBeforeAlert.current = null
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const layer = alertVisible ? 'alert' : fullscreen ? 'zoom' : 'detail'
    if (layer === 'alert') {
      alertRef.current?.querySelector('button')?.focus({ preventScroll: true })
    } else if (previousLayer.current === 'alert' && focusBeforeAlert.current?.isConnected) {
      focusBeforeAlert.current.focus({ preventScroll: true })
    } else if (previousLayer.current === 'zoom' && layer === 'detail') {
      zoomTriggerRef.current?.focus({ preventScroll: true })
    } else {
      dialogRef.current?.querySelector<HTMLButtonElement>('[data-modal-close]')?.focus({ preventScroll: true })
    }
    previousLayer.current = layer
  }, [isOpen, fullscreen, alertVisible])

  // Distancia mínima para considerar un swipe
  const minSwipeDistance = 50

  // Adjust this component before committing children with a different product.
  // The source guard settles on the next render; polling does not change it.
  if (source.producto !== initialProduct || source.isOpen !== isOpen) {
    setSource({ producto: initialProduct, isOpen })
    setProducto(initialProduct)
    if (source.isOpen !== isOpen || source.producto.id !== initialProduct.id) {
      setFullscreen(false)
      setAlertConfig(null)
      setAgregando(false)
    }
    if (source.producto.id !== initialProduct.id) {
      setImagenActual(0)
      setYaEnCarrito(false)
    }
  }

  if (!isOpen) return null

  // Obtener imágenes ordenadas o usar imagenUrl como fallback
  const imagenes = producto.imagenes && producto.imagenes.length > 0
    ? [...producto.imagenes].sort((a, b) => a.orden - b.orden)
    : producto.imagenUrl
    ? [{ id: 0, url: producto.imagenUrl, esPrincipal: true, orden: 0 }]
    : []

  if (imagenActual !== 0 && imagenActual >= imagenes.length) setImagenActual(0)

  const handleAgregarCarrito = async () => {
    const generation = actionGeneration.current
    const active = () => generation === actionGeneration.current
    // Verificar estado del producto
    if (producto.estado === 'reservado') {
      setAlertConfig({ show: true, message: 'Este producto está reservado por otro comprador', type: 'warning' })
      return
    }

    if (producto.estado === 'vendido') {
      setAlertConfig({ show: true, message: 'Este producto ya fue vendido', type: 'error' })
      return
    }

    setAgregando(true)

    try {
      await getSessionId()
      if (!active()) return
      const body = {
        productoId: producto.id,
        cantidad: 1, // Siempre 1 unidad
      }

      const response = await fetch('/api/carrito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (!active()) return

      if (!response.ok) {
        const error = await response.json()
        if (!active()) return
        
        // Si el producto ya está en el carrito, actualizar el estado
        if (error.yaEnCarrito) {
          setYaEnCarrito(true)
          setAlertConfig({ show: true, message: 'Este producto ya está en tu carrito', type: 'info' })
        } else {
          setAlertConfig({ show: true, message: error.error || 'Error al agregar al carrito', type: 'error' })
        }
        return
      }

      setYaEnCarrito(true) // Actualizar estado después de agregar
      setAlertConfig({ show: true, message: `✅ ${producto.nombre} agregado al carrito`, type: 'success' })
      onClose()
    } catch (error) {
      if (active()) {
        console.error('Error al agregar al carrito:', error)
        setAlertConfig({ show: true, message: 'Error al agregar al carrito', type: 'error' })
      }
    } finally {
      if (active()) setAgregando(false)
    }
  }

  const siguienteImagen = () => {
    if (imagenes.length < 2) return
    setImagenActual((prev) => (prev + 1) % imagenes.length)
  }

  const anteriorImagen = () => {
    if (imagenes.length < 2) return
    setImagenActual((prev) => (prev - 1 + imagenes.length) % imagenes.length)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      siguienteImagen()
    }
    if (isRightSwipe) {
      anteriorImagen()
    }
  }

  const closeTopLayer = () => {
    if (alertVisible) setAlertConfig(null)
    else if (fullscreen) setFullscreen(false)
    else onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={fullscreen ? `Vista ampliada de ${producto.nombre}` : producto.nombre}
      aria-modal="true"
      className="m-0 p-0 border-0 bg-transparent max-w-none max-h-none w-full h-full"
      onFocusCapture={(event) => {
        if (!alertVisible && event.target instanceof HTMLElement) focusBeforeAlert.current = event.target
      }}
      onCancel={(event) => { event.preventDefault(); closeTopLayer() }}
      onKeyDownCapture={(event) => {
        if (event.key === 'Tab') {
          const layer = alertVisible ? alertRef.current : dialogRef.current
          const controls = Array.from(layer?.querySelectorAll<HTMLElement>(
            'button, a[href], input, select, textarea, [tabindex]'
          ) ?? []).filter(element => element.tabIndex >= 0 &&
            !element.matches(':disabled') && !element.closest('[inert]') && element.getClientRects().length > 0)
          const first = controls[0]
          const last = controls[controls.length - 1]
          const active = document.activeElement
          if (first && last && (!layer?.contains(active) ||
            (event.shiftKey ? active === first : active === last))) {
            event.preventDefault()
            const next = event.shiftKey ? last : first
            next.focus()
          }
        }
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          closeTopLayer()
        }
      }}
    >
      {/* Modal principal */}
      {!fullscreen && (
        <div
          inert={alertVisible}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
          onClick={onClose}
        >
          <div
            className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Header */}
        <div className="sticky top-0 z-10 flex justify-between items-center p-4 border-b-4 border-black bg-white">
          <h2 className="text-xl font-bold font-title uppercase tracking-wide text-black">{producto.nombre}</h2>
          <button
            type="button"
            data-modal-close
            aria-label="Cerrar ficha de producto"
            onClick={onClose}
            className="w-11 h-11 text-3xl font-bold hover:opacity-60 transition-opacity text-black"
          >
            ×
          </button>
        </div>

        {/* Carrusel de Imágenes */}
        {(
          <div 
            className="relative bg-gray-50" 
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <button
              ref={zoomTriggerRef}
              type="button"
              aria-label={`Ampliar imagen de ${producto.nombre}`}
              disabled={!imagenes[imagenActual]?.url}
              className="relative block p-0 border-0 bg-transparent h-80 w-full cursor-zoom-in"
              onClick={() => { if (imagenes[imagenActual]?.url) setFullscreen(true) }}
              title="Click para ver en pantalla completa"
            >
              <ImagenModal
                key={JSON.stringify([producto.id, imagenActual, imagenes[imagenActual]?.url])}
                url={imagenes[imagenActual]?.url}
                nombre={producto.nombre}
              />
            </button>

            {/* Controles del carrusel */}
            {imagenes.length > 1 && (
              <>
                <button
                  aria-label="Imagen anterior"
                  onClick={anteriorImagen}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center font-bold text-xl hover:bg-gray-700 transition-colors bg-black text-white"
                >
                  ‹
                </button>
                <button
                  aria-label="Imagen siguiente"
                  onClick={siguienteImagen}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center font-bold text-xl hover:bg-gray-700 transition-colors bg-black text-white"
                >
                  ›
                </button>

                {/* Indicadores */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {imagenes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setImagenActual(index)}
                      className="h-6 transition-all border-2 border-black"
                      style={{
                        backgroundColor: index === imagenActual ? '#000000' : '#FFFFFF',
                        width: '24px'
                      }}
                      aria-label={`Ir a imagen ${index + 1}`}
                      aria-current={index === imagenActual ? 'true' : undefined}
                    />
                  ))}
                </div>
                
                {/* Contador de imágenes */}
                <div className="absolute top-4 right-4 px-3 py-1 font-semibold text-sm font-body bg-black text-white">
                  {imagenActual + 1} / {imagenes.length}
                </div>
              </>
            )}
          </div>
        )}

        {/* Contenido */}
        <div className="p-6 space-y-4">
          {/* Estado del Producto */}
          {producto.estado && producto.estado !== 'disponible' && (
            <div 
              className="p-4 text-center border-2"
              style={{ 
                backgroundColor: producto.estado === 'reservado' ? '#F5F5F5' : '#F5F5F5',
                borderColor: producto.estado === 'reservado' ? '#666666' : '#000000'
              }}
            >
              {producto.estado === 'reservado' && (
                <div>
                  <div className="text-xl font-bold mb-2 font-title uppercase" style={{ color: '#5E18EB' }}>
                    ⏱️ Producto Reservado
                  </div>
                  {producto.estado === 'reservado' && (
                    <div className="text-lg font-semibold mb-2 font-body text-gray-700">
                      <ReservaClock timing={producto.reservaTiempo} />
                    </div>
                  )}
                  <p className="text-sm font-body text-gray-600">
                    Este producto está reservado por otro comprador.
                  </p>
                  <p className="text-sm font-semibold mt-2 font-body text-black">
                    Si no se confirma la venta en el tiempo indicado, el producto volverá a estar disponible automáticamente.
                  </p>
                </div>
              )}
              {producto.estado === 'vendido' && (
                <div>
                  <div className="text-xl font-bold mb-2 font-title uppercase text-black">
                    ✅ Producto Vendido
                  </div>
                  <p className="text-sm font-body text-gray-600">
                    Este producto ya ha sido vendido y no está disponible.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Descripción */}
          {producto.descripcion && (
            <div>
              <p className="font-body text-gray-700 whitespace-pre-line">{producto.descripcion}</p>
            </div>
          )}
          {/* Precio */}
          <div className="flex justify-between items-center">
            <span className="text-3xl font-body font-title text-black">
              ${producto.precio.toFixed(2)}
            </span>
          </div>


          {/* Selector de Cantidad - Comentado: Solo 1 unidad por producto */}
          {/* {producto.stock > 0 && (
            <div>
              <h3 className="font-semibold mb-2" style={{ color: '#1F0354' }}>Cantidad</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  className="w-10 h-10 rounded-md font-bold text-white hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: '#5E18EB' }}
                >
                  -
                </button>
                <span className="text-xl font-semibold w-12 text-center" style={{ color: '#1F0354' }}>
                  {cantidad}
                </span>
                <button
                  onClick={() => setCantidad(Math.min(producto.stock, cantidad + 1))}
                  className="w-10 h-10 rounded-md font-bold text-white hover:opacity-80 transition-opacity"
                  style={{ backgroundColor: '#5E18EB' }}
                >
                  +
                </button>
              </div>
            </div>
          )} */}

          {/* Botón Agregar al Carrito */}
          <button
            onClick={handleAgregarCarrito}
            disabled={agregando || producto.estado !== 'disponible' || yaEnCarrito}
            className="w-full py-3 font-bold text-white text-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-title uppercase tracking-wide bg-black"
          >
            {agregando ? (
              <>
                <Spinner size="sm" color="#ffffff" />
                <span>Agregando...</span>
              </>
            ) : 
             yaEnCarrito ? '✓ Ya en tu Carrito' :
             producto.estado === 'reservado' ? '⏱️ Producto Reservado' :
             producto.estado === 'vendido' ? '✅ Ya Vendido' :
             producto.estado === 'no-disponible' ? 'Producto no disponible' :
             '🛒 Agregar al Carrito'}
          </button>
        </div>
          </div>
        </div>
      )}

      {/* Modal de pantalla completa */}
      {fullscreen && (
        <div 
          inert={alertVisible}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black"
          onClick={() => setFullscreen(false)}
        >
          {/* Botón cerrar */}
          <button
            type="button"
            data-modal-close
            aria-label="Cerrar vista ampliada"
            onClick={() => setFullscreen(false)}
            className="absolute top-4 right-4 z-10 w-12 h-12 flex items-center justify-center text-3xl font-bold hover:bg-gray-700 transition-colors bg-black text-white"
          >
            ×
          </button>

          {/* Contador de imágenes */}
          {imagenes.length > 1 && (
            <div className="absolute top-4 left-4 z-10 px-4 py-2 font-semibold text-lg font-body bg-white text-black">
              {imagenActual + 1} / {imagenes.length}
            </div>
          )}

          {/* Imagen en pantalla completa */}
          <div 
            className="relative w-full h-full"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <ImagenModal
              key={JSON.stringify([producto.id, imagenActual, imagenes[imagenActual]?.url])}
              url={imagenes[imagenActual]?.url}
              nombre={producto.nombre}
              zoom
            />
          </div>

          {/* Controles de navegación */}
          {imagenes.length > 1 && (
            <>
              <button
                aria-label="Imagen anterior"
                onClick={(e) => {
                  e.stopPropagation()
                  anteriorImagen()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center font-bold text-3xl hover:bg-gray-700 transition-colors z-10 bg-black text-white"
              >
                ‹
              </button>
              <button
                aria-label="Imagen siguiente"
                onClick={(e) => {
                  e.stopPropagation()
                  siguienteImagen()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center font-bold text-3xl hover:bg-gray-700 transition-colors z-10 bg-black text-white"
              >
                ›
              </button>

              {/* Indicadores */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {imagenes.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation()
                      setImagenActual(index)
                    }}
                    className="h-6 transition-all border-2 border-white"
                    style={{
                      backgroundColor: index === imagenActual ? '#FFFFFF' : '#000000',
                      width: '24px'
                    }}
                    aria-label={`Ir a imagen ${index + 1}`}
                    aria-current={index === imagenActual ? 'true' : undefined}
                  />
                ))}
              </div>
            </>
          )}

          {/* Hint de cerrar */}
          <div className="absolute bottom-4 right-4 px-4 py-2 text-sm font-medium z-10 font-body bg-white text-black">
            Escape para cerrar
          </div>
        </div>
      )}

      {alertConfig?.show && (
        <div ref={alertRef} role="alertdialog" aria-modal="true"
          aria-label={alertConfig.title || alertConfig.message}
          className="fixed inset-0 z-[70]">
          <Alert
            title={alertConfig.title}
            message={alertConfig.message}
            type={alertConfig.type}
            onClose={() => setAlertConfig(null)}
          />
        </div>
      )}
    </dialog>
  )
}
