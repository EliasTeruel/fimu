// Browser loader only; importing this module during SSR does not access the DOM.
export interface UploadOptions {
  multiple: boolean
  maxFiles: number
  sources: string[]
  showAdvancedOptions: boolean
  cropping: boolean
  maxImageFileSize: number
  maxImageWidth: number
  maxImageHeight: number
  clientAllowedFormats: string[]
  styles: {
    palette: Record<string, string>
    fonts: Record<string, { url: string | null; active: boolean } | null>
  }
  text: Record<string, string>
}
export interface UploadSuccess { event: 'success'; info: { secure_url: string } }
export interface UploadWidget {
  open(): void
  close(): void
  destroy(): Promise<void> | void
}
export interface CloudinaryWidgetApi {
  createUploadWidget(options: UploadOptions & { cloudName: string; uploadPreset: string }, callback: (error: unknown, result: unknown) => void): UploadWidget
}
declare global { interface Window { cloudinary?: CloudinaryWidgetApi } }

const scriptId = 'fimu-cloudinary-upload-widget'
const scriptUrl = 'https://upload-widget.cloudinary.com/global/all.js'
const loads = new WeakMap<Document, Promise<CloudinaryWidgetApi>>()

export function loadUploadWidget(): Promise<CloudinaryWidgetApi> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Widget requires a browser'))
  if (typeof window.cloudinary?.createUploadWidget === 'function') return Promise.resolve(window.cloudinary)
  const existing = loads.get(document)
  if (existing) return existing
  const pending = new Promise<CloudinaryWidgetApi>((resolve, reject) => {
    const found = document.getElementById(scriptId)
    if (found && (!(found instanceof HTMLScriptElement) || found.src !== scriptUrl)) {
      reject(new Error('Unexpected upload script')); return
    }
    const script = found as HTMLScriptElement | null ?? document.createElement('script')
    const cleanup = () => {
      script.removeEventListener('load', loaded)
      script.removeEventListener('error', failed)
    }
    const failed = () => {
      cleanup()
      script.remove() // Retry only after a terminal load error, never while in flight.
      reject(new Error('Unable to load upload widget'))
    }
    const loaded = () => {
      if (typeof window.cloudinary?.createUploadWidget !== 'function') { failed(); return }
      cleanup()
      resolve(window.cloudinary)
    }
    script.addEventListener('load', loaded)
    script.addEventListener('error', failed)
    if (!found) {
      script.id = scriptId
      script.src = scriptUrl
      script.async = true
      document.head.appendChild(script)
    }
  })
  loads.set(document, pending)
  void pending.catch(() => { loads.delete(document) })
  return pending
}

export function readUploadSuccess(result: unknown): UploadSuccess | null {
  if (!result || typeof result !== 'object' || !('event' in result) || result.event !== 'success' || !('info' in result)) return null
  const info = result.info
  if (!info || typeof info !== 'object' || !('secure_url' in info) || typeof info.secure_url !== 'string') return null
  try {
    const url = new URL(info.secure_url)
    if (url.protocol !== 'https:' || url.username || url.password) return null
    return { event: 'success', info: { secure_url: info.secure_url } }
  } catch { return null }
}
