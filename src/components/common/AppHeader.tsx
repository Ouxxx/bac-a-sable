import { useState } from 'react'
import { Button } from '@components/base'
import { LoginModal } from '@components/common/LoginModal'

export function AppHeader() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const handleValidateLogin = ({
    username,
    password,
  }: {
    username: string
    password: string
  }) => {
    // TODO: brancher la logique de connexion (API).
    console.log({ username, password })
  }

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <span className="text-lg font-semibold text-slate-900">Bac a sable</span>
          <Button type="primary" onClick={() => setIsLoginOpen(true)}>
            Connexion
          </Button>
        </div>
      </header>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onValidate={handleValidateLogin}
      />
    </>
  )
}
