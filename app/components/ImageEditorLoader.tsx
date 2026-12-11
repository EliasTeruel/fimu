'use client'

import { useEffect, useRef, useState } from 'react'
import type ImageEditor from './ImageEditor'
import type { ComponentProps } from 'react'

export default function ImageEditorLoader(props: ComponentProps<typeof ImageEditor>) {
  const [Editor, setEditor] = useState<typeof ImageEditor | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let active = true
    import('./ImageEditor').then(module => {
      if (active) setEditor(() => module.default)
    }).catch(() => {
      if (active) setFailed(true)
    })
    return () => { active = false }
  }, [attempt])

  useEffect(() => {
    if (Editor) return
    const element = dialog.current
    if (!element) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = overflow
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [Editor])

  if (Editor) return <Editor {...props} />

  return (
    <dialog ref={dialog} aria-labelledby="image-editor-loading-title"
      onCancel={event => { event.preventDefault(); props.onCancel() }}
      onKeyDown={event => {
        if (event.key !== 'Tab') return
        const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>('button')
        if (!buttons?.length) return
        const first = buttons[0], last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }}
      className="m-auto max-w-sm rounded bg-white p-6 text-black backdrop:bg-black/80">
      <h2 id="image-editor-loading-title" className="text-lg font-semibold">Editar imagen</h2>
      {failed
        ? <p role="alert" className="my-4">No pudimos cargar el editor. Podés reintentar sin perder los datos del producto.</p>
        : <p role="status" className="my-4">Cargando editor…</p>}
      <div className="flex gap-4">
        <button type="button" onClick={props.onCancel} className="border px-4 py-2">Cancelar</button>
        {failed && <button type="button" className="bg-black px-4 py-2 text-white"
          onClick={() => { setFailed(false); setAttempt(value => value + 1) }}>Reintentar</button>}
      </div>
    </dialog>
  )
}
