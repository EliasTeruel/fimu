'use client'

import { useEffect, useRef, useState } from 'react'
import type ReservaConfig from './ReservaConfig'

export default function ReservaConfigLoader() {
  const [Config, setConfig] = useState<typeof ReservaConfig | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const container = useRef<HTMLDivElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    let active = true
    import('./ReservaConfig').then(module => {
      if (!active) return
      restoreFocus.current = !!container.current?.contains(document.activeElement)
      setConfig(() => module.default)
    }).catch(() => {
      if (active) setFailed(true)
    })
    return () => { active = false }
  }, [attempt])

  useEffect(() => {
    if (Config && restoreFocus.current) container.current?.focus({ preventScroll: true })
  }, [Config])

  return <div ref={container} tabIndex={-1} role="group" aria-label="Reservas y horarios">
    {Config ? <Config /> : <section className="mt-8 border-t-2 border-black pt-6 text-black" aria-labelledby="reserva-config-loading-title">
      <h2 id="reserva-config-loading-title" className="text-xl font-semibold">Reservas y horarios</h2>
      {failed ? <p role="alert" className="my-3 text-red-700">No pudimos cargar la configuración de reservas.</p>
        : <p role="status" className="my-3">Cargando configuración de reservas…</p>}
      {(failed || attempt > 0) && <button type="button" aria-disabled={!failed} className="border border-black px-4 py-2 aria-disabled:opacity-50" onClick={() => {
          if (!failed) return
          setFailed(false); setAttempt(value => value + 1)
        }}>Reintentar carga</button>
      }
    </section>}
  </div>
}
