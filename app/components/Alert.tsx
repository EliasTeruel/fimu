'use client'

import { useId } from 'react'
import { useNativeDialog } from '../hooks/useNativeDialog'

interface AlertProps {
  title?: string
  message: string
  type?: 'info' | 'success' | 'error' | 'warning'
  onClose: () => void
}

export default function Alert({ title, message, type = 'info', onClose }: AlertProps) {
  const dialogRef = useNativeDialog()
  const titleId = useId()
  const messageId = useId()

  const colors = {
    info: { bg: '#D1ECFF', border: '#5E18EB', text: '#1F0354' },
    success: { bg: '#D1ECFF', border: '#5E18EB', text: '#1F0354' },
    error: { bg: '#FFE5E5', border: '#FF6012', text: '#1F0354' },
    warning: { bg: '#FFF0FB', border: '#FF5BC7', text: '#1F0354' }
  }

  const color = colors[type]

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-4 open:flex items-center justify-center"
      style={{ backgroundColor: 'rgba(31, 3, 84, 0.75)' }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 max-h-full overflow-y-auto border-2 animate-scale-in"
        style={{ borderColor: color.border, backgroundColor: color.bg }}
        onClick={(e) => e.stopPropagation()}
      >
        {(
          <h3 id={titleId} className="text-xl font-bold mb-3" style={{ color: color.text }}>
            {title || (type === 'error' ? 'No se pudo completar la solicitud' : type === 'success' ? 'Listo' : 'Aviso')}
          </h3>
        )}
        <p id={messageId} className="text-base mb-6 whitespace-pre-wrap break-words" style={{ color: color.text }}>
          {message}
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 rounded-md font-semibold text-white hover:opacity-90 transition-opacity"
          style={{ backgroundColor: color.border }}
        >
          Aceptar
        </button>
      </div>
      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </dialog>
  )
}
