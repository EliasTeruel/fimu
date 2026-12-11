'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { loadUploadWidget, readUploadSuccess, type CloudinaryWidgetApi, type UploadOptions, type UploadSuccess, type UploadWidget } from '@/lib/cloudinary-upload-widget'

interface Props {
  options: UploadOptions
  uploadPreset?: string
  cloudName?: string
  onSuccess: (result: UploadSuccess) => void
  children: ReactNode
  disabled?: boolean
  className?: string
}

export default function CloudinaryUploadWidget({ options, uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET, cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, onSuccess, children, disabled = false, className }: Props) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [error, setError] = useState<string | null>(null)
  const callback = useRef(onSuccess)
  const actions = useRef<{ open: () => void; close: () => void; retry: () => void } | null>(null)
  useEffect(() => { callback.current = onSuccess }, [onSuccess])

  useEffect(() => {
    let disposed = false
    let api: CloudinaryWidgetApi | undefined
    let widget: UploadWidget | undefined
    let pending = false
    const fail = (message: string) => { if (!disposed) { setError(message); setStatus('error') } }
    const load = async () => {
      if (pending) return
      pending = true
      try {
        if (!cloudName || !uploadPreset) throw new Error('Missing public configuration')
        const loaded = await loadUploadWidget()
        if (!disposed) { api = loaded; setStatus('ready'); setError(null) }
      } catch { fail('No se pudo cargar el selector de imágenes.') }
      finally { pending = false }
    }
    actions.current = {
      retry: () => { setStatus('loading'); setError(null); void load() },
      open: () => {
        if (disposed || !api || !cloudName || !uploadPreset) return
        try {
          if (!widget) widget = api.createUploadWidget({ ...options, cloudName, uploadPreset }, (uploadError, result) => {
            if (disposed) return
            if (uploadError) { setError('No se pudo subir la imagen. Inténtalo nuevamente.'); return }
            if (result && typeof result === 'object' && 'event' in result && result.event === 'success') {
              const success = readUploadSuccess(result)
              if (!success) { setError('El servicio devolvió una imagen inválida.'); return }
              setError(null)
              callback.current(success)
            }
          })
          widget.open()
          setError(null)
        } catch { fail('No se pudo abrir el selector de imágenes.') }
      },
      close: () => { try { widget?.close() } catch { fail('No se pudo cerrar el selector de imágenes.') } },
    }
    void load()
    return () => {
      disposed = true
      actions.current = null
      // The shared script belongs to the document; only this instance is destroyed.
      try { void Promise.resolve(widget?.destroy()).catch(() => {}) } catch { /* Ignore provider cleanup errors after unmount. */ }
    }
  }, [options, cloudName, uploadPreset])

  return <>
    <button type="button" className={className} disabled={disabled || status !== 'ready'} onClick={() => actions.current?.open()}>{children}</button>
    {status === 'loading' && <p role="status">Cargando selector de imágenes…</p>}
    {error && <p role="alert">{error}</p>}
    {status === 'error' && <button type="button" onClick={() => actions.current?.retry()}>Reintentar carga</button>}
  </>
}
