'use client'

import { useEffect, useRef } from 'react'

/** Native modal semantics keep focus inside and make the background inert. */
export function useNativeDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true })
      }
    }
  }, [])
  return ref
}
