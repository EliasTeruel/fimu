'use client'

import { useId } from 'react'
import { useNativeDialog } from '../hooks/useNativeDialog'

interface ConfirmProps {
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
}

export default function Confirm({ 
  title = '¿Estás seguro?',
  message, 
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  onConfirm, 
  onCancel 
}: ConfirmProps) {
  const dialogRef = useNativeDialog()
  const titleId = useId()
  const messageId = useId()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onCancel={(event) => { event.preventDefault(); onCancel() }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-4 open:flex items-center justify-center"
      style={{ backgroundColor: 'rgba(31, 3, 84, 0.75)' }}
      onClick={(event) => { if (event.target === event.currentTarget) onCancel() }}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 max-h-full overflow-y-auto border-2 animate-scale-in"
        style={{ borderColor: '#FF5BC7', backgroundColor: '#FFF0FB' }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id={titleId} className="text-xl font-bold mb-3" style={{ color: '#1F0354' }}>
          {title}
        </h3>
        <p id={messageId} className="text-base mb-6 whitespace-pre-wrap break-words" style={{ color: '#1F0354' }}>
          {message}
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#FFC3E5', color: '#1F0354' }}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-md font-semibold text-white hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#FF6012' }}
          >
            {confirmText}
          </button>
        </div>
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
