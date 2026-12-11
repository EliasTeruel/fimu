/**
 * Utilidades para optimizar imágenes de Cloudinary
 */

interface CloudinaryTransformOptions {
  width?: number
  height?: number
  quality?: number | 'auto'
  format?: 'webp' | 'avif' | 'jpg' | 'png' | 'auto'
  crop?: 'fill' | 'fit' | 'scale' | 'limit'
}

/**
 * Optimiza una URL de Cloudinary agregando transformaciones
 * @param url - URL original de Cloudinary
 * @param options - Opciones de transformación
 * @returns URL optimizada con transformaciones
 */
export function optimizeCloudinaryImage(
  url: string,
  options: CloudinaryTransformOptions = {}
): string {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return url
  }

  // Solo delivery público de imágenes; conservar el texto original de la URL.
  if (!['http:', 'https:'].includes(parsed.protocol) ||
      parsed.hostname !== 'res.cloudinary.com' ||
      parsed.username || parsed.password || parsed.port) return url

  const parts = url.match(/^(https?:\/\/[^/?#]+)(\/[^?#]*)([?#].*)?$/i)
  if (!parts || parts[2] !== parsed.pathname) return url
  const delivery = parts[2].match(/^\/([a-z0-9_-]+)\/image\/upload\/(.+)$/i)
  if (!delivery || delivery[2].split('/').some(segment => !segment)) return url

  const imagePath = delivery[2]
  const firstSegment = imagePath.split('/')[0]
  // No reinterpretar cadenas, presets nombrados, variables ni firmas existentes.
  // Ante carpetas ambiguas (p. ej. c_catalogo), conservar la URL es más seguro.
  if (imagePath.includes('/') && /^(?:[a-z][a-z0-9]*_|\$|s--)/i.test(firstSegment)) return url

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill'
  } = options

  try {
    // Construir transformaciones
    const transformations: string[] = []

    if (width) transformations.push(`w_${width}`)
    if (height) transformations.push(`h_${height}`)
    if (crop) transformations.push(`c_${crop}`)
    if (quality) transformations.push(`q_${quality}`)
    if (format) transformations.push(`f_${format}`)

    // Agregar compresión adicional
    transformations.push('fl_progressive') // Carga progresiva
    transformations.push('fl_lossy') // Compresión con pérdida mínima

    const transformString = transformations.join(',')

    // Reconstruir URL con transformaciones
    return `${parts[1]}/${delivery[1]}/image/upload/${transformString}/${imagePath}${parts[3] ?? ''}`
  } catch {
    return url
  }
}

/**
 * Tamaño de tarjeta según contenedor, padding y grilla E06 (2/3/4 columnas).
 */
export const PRODUCT_CARD_SIZES = '(min-width: 1280px) 292px, (min-width: 1024px) calc((100vw - 112px) / 4), (min-width: 768px) calc((100vw - 80px) / 3), (min-width: 640px) calc((100vw - 64px) / 2), calc((100vw - 48px) / 2)'

/** Width-only scaling keeps each w descriptor true for every aspect ratio. */
export function productCardImage(url: string): { src: string; srcSet?: string; sizes?: string } {
  const variant = (width: number) => optimizeCloudinaryImage(url, {
    width, crop: 'scale', quality: 80, format: 'webp'
  })
  const src = variant(400)
  // E02.2-A decides which URLs can be transformed. Never invent descriptors
  // for passthrough URLs; whitespace/trailing commas are unsafe in srcset.
  if (src === url || /\s|,$/.test(url)) return { src: url }
  return {
    src,
    srcSet: [192, 256, 320, 384, 480, 640, 768].map(width => `${variant(width)} ${width}w`).join(', '),
    sizes: PRODUCT_CARD_SIZES
  }
}

/** Contain budget in physical pixels; no invented intrinsic-width descriptors.
 * Zoom uses native DPR (at least 2 for detail); limit never enlarges small originals.
 */
export function productModalImage(url: string, width: number, height: number, dpr: number, zoom = false): string {
  // Query parameters may carry signatures; preserve them conservatively.
  if (url.includes('?')) return url
  const density = zoom ? Math.max(2, dpr) : dpr
  return optimizeCloudinaryImage(url, {
    width: Math.ceil(width * density), height: Math.ceil(height * density),
    crop: 'limit', quality: zoom ? 95 : 85, format: 'webp'
  })
}

/** Presets existentes para las otras superficies; sin cambios de comportamiento. */
export const CloudinaryPresets = {
  /** Thumbnail pequeño para previews (200x200) */
  thumbnail: (url: string) => optimizeCloudinaryImage(url, {
    width: 200,
    height: 200,
    quality: 70,
    format: 'webp',
    crop: 'fill'
  }),

  /** Card de producto en lista (400x400) */
  productCard: (url: string) => optimizeCloudinaryImage(url, {
    width: 400,
    height: 400,
    quality: 80,
    format: 'webp',
    crop: 'fit'
  }),

  /** Modal de producto (800x800) */
  productModal: (url: string) => optimizeCloudinaryImage(url, {
    width: 800,
    height: 800,
    quality: 85,
    format: 'webp',
    crop: 'fit'
  }),

  /** Vista completa para admin (1200x1200) */
  fullSize: (url: string) => optimizeCloudinaryImage(url, {
    width: 1200,
    height: 1200,
    quality: 90,
    format: 'auto',
    crop: 'limit'
  }),

  /** Avatar de usuario (100x100) */
  avatar: (url: string) => optimizeCloudinaryImage(url, {
    width: 100,
    height: 100,
    quality: 75,
    format: 'webp',
    crop: 'fill'
  })
}
