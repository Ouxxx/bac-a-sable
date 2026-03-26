import { useEffect, type ReactNode } from 'react'
import { Button } from '@components/base'

type ModalProps = {
  isOpen: boolean
  title: ReactNode
  children: ReactNode
  onCancel: () => void
  onValidate: () => void
  /** Libellé du bouton d'annulation (defaut : Annuler) */
  cancelLabel?: string
  /** Libellé du bouton de validation (defaut : Valider) */
  validateLabel?: string
}

export function Modal({
  isOpen,
  title,
  children,
  onCancel,
  onValidate,
  cancelLabel = 'Annuler',
  validateLabel = 'Valider',
}: ModalProps) {
  
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCancel()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onCancel])

  if (!isOpen) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-6"
      role="presentation"
      onClick={onCancel}
    >
      <div
        className="flex w-full max-w-md flex-col overflow-hidden rounded-xl bg-white shadow-xl"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        </div>

        <div className="min-h-[6rem] max-h-[min(60vh,28rem)] overflow-y-auto px-6 pt-6 pb-4 text-sm text-slate-700">
          {children}
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">
          <Button type="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button type="primary" onClick={onValidate}>
            {validateLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
