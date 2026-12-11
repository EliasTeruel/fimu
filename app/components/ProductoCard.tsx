'use client'

import { useState } from 'react'
import { productCardImage } from '@/lib/cloudinary-utils'

const PRODUCT_PLACEHOLDER = '/product-placeholder.svg'

// The parent key resets recovery when either the product or its photo changes.
function ProductPhoto({ url, name, index }: { url: string; name: string; index: number }) {
  const [status, setStatus] = useState<'photo' | 'placeholder' | 'failed'>(url && url !== PRODUCT_PLACEHOLDER ? 'photo' : 'placeholder')
  const alt = status === 'photo' ? name : `Sin fotografía disponible de ${name}`

  if (status === 'failed') return (
    <span role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-gray-600">
      Sin fotografía disponible
    </span>
  )

  const image = status === 'photo' ? productCardImage(url) : { src: PRODUCT_PLACEHOLDER }
  return (
    // Cloudinary variants apply only to photos; a new node clears srcset on fallback.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={status}
      {...image}
      alt={alt}
      className="object-contain"
      style={{ position: 'absolute', width: '100%', height: '100%', inset: 0 }}
      fetchPriority={index < 4 ? 'high' : undefined}
      loading={index < 4 ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setStatus(status === 'photo' ? 'placeholder' : 'failed')}
    />
  )
}

interface ProductoImagen {
  id: number
  url: string
  esPrincipal: boolean
  orden: number
}

export interface Producto {
  id: number
  nombre: string
  descripcion: string | null
  precio: number
  stock: number
  imagenUrl: string | null
  imagenes?: ProductoImagen[]
  estado?: string
  reservadoEn?: Date | null
  compradorInfo?: string | null
  createdAt: Date
  categoria?: string
}

interface ProductoCardProps {
  producto: Producto
  index?: number
  onClick?: (producto: Producto) => void
  showStock?: boolean
  customColors?: {
    border?: string
    imageBg?: string
    title?: string
    price?: string
    button?: string
    disponible?: string
    reservado?: string
    vendido?: string
  }
}

export default function ProductoCard({ 
  producto, 
  index = 0,
  onClick,
  showStock = false,
  customColors = {}
}: ProductoCardProps) {
  
  // Colores minimalistas (blanco, negro y grises)
  const colors = {
    border: customColors.border || '#000000',
    imageBg: customColors.imageBg || '#FFFFFF',
    title: customColors.title || '#000000',
    price: customColors.price || '#000000',
    button: customColors.button || '#000000',
    disponible: customColors.disponible || '#000000',
    reservado: customColors.reservado || '#666666',
    vendido: customColors.vendido || '#444444',
  }

  // Obtener imagen principal
  const obtenerImagenPrincipal = () => {
    const imagenPrincipal = producto.imagenes?.find(img => img.esPrincipal)?.url
    return (imagenPrincipal || producto.imagenes?.[0]?.url || producto.imagenUrl || '').trim()
  }

  // Determinar texto y color del badge de estado
  const getEstadoBadge = () => {
    if (producto.estado === 'reservado') {
      return { text: 'RESERVADO', bgColor: '#E5E5E5', textColor: colors.reservado }
    }
    if (producto.estado === 'vendido') {
      return { text: 'VENDIDO', bgColor: '#F5F5F5', textColor: colors.vendido }
    }
    return { text: 'DISPONIBLE', bgColor: '#FFFFFF', textColor: colors.disponible }
  }

  const badge = getEstadoBadge()
  const imageUrl = obtenerImagenPrincipal()

  return (
    <div
      className="relative bg-white overflow-hidden hover:opacity-80 transition-opacity duration-300 motion-reduce:transition-none"
    >
      {/* Imagen del producto - ocupa todo el ancho sin padding */}
      <div className="relative aspect-square w-full" style={{ backgroundColor: colors.imageBg }}>
        <ProductPhoto key={JSON.stringify([producto.id, imageUrl])} url={imageUrl} name={producto.nombre} index={index} />
      </div>

      {/* Contenido de la card - información abajo */}
      <div className="p-4 bg-white">
        {onClick && (
          <button
            type="button"
            className="product-card-trigger absolute inset-0 z-10 cursor-pointer"
            aria-label={`Ver detalles de ${producto.nombre}`}
            onClick={() => onClick(producto)}
          />
        )}
        {/* Título */}
        <h3 
          className="text-sm font-medium mb-2 line-clamp-1 uppercase tracking-wide font-body" 
          style={{ color: colors.title }}
        >
          {producto.nombre}
        </h3>

        {/* Precio y Badge */}
        <div className="product-price-slot flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="min-w-0 max-w-full break-words text-lg font-body font-title" style={{ color: colors.price }}>
            ${producto.precio.toFixed(2)}
          </span>
          
          {/* Badge de Estado - Solo mostrar si está vendido */}
          {producto.estado === 'vendido' && (
            <span
              className="shrink-0 text-xs px-3 py-1 font-medium tracking-wider font-body"
              style={{ 
                backgroundColor: badge.bgColor,
                color: badge.textColor,
                border: `1px solid ${badge.textColor}`
              }}
            >
              {badge.text}
            </span>
          )}
        </div>

        {/* Stock (opcional) */}
        {showStock && (
          <div className="mb-3">
            <span
              className="text-xs px-3 py-1 font-medium tracking-wider inline-block font-body"
              style={{ 
                backgroundColor: producto.stock > 0 ? '#FFFFFF' : '#F5F5F5',
                color: producto.stock > 0 ? colors.disponible : colors.reservado,
                border: `1px solid ${producto.stock > 0 ? colors.disponible : colors.reservado}`
              }}
            >
              {producto.stock > 0 ? `STOCK: ${producto.stock}` : 'SIN STOCK'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
