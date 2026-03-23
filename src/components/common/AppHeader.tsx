import { useState } from 'react'
import { Button } from '@components/base/Button'
import { Modal } from '@components/modal/Modal'

export function AppHeader() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)

  const handleCancelLogin = () => {
    setIsLoginModalOpen(false)
  }

  const handleValidateLogin = () => {
    // TODO: brancher la logique de connexion (API, formulaire, etc.)
    setIsLoginModalOpen(false)
  }

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <span className="text-lg font-semibold text-slate-900">Bac a sable</span>
          <Button type="primary" onClick={() => setIsLoginModalOpen(true)}>
            Connexion
          </Button>
        </div>
      </header>

      <Modal
        isOpen={isLoginModalOpen}
        title="Connexion"
        onCancel={handleCancelLogin}
        onValidate={handleValidateLogin}
      >
        <p>Ceci est une modale de demonstration.</p>
      </Modal>
    </>
  )
}
