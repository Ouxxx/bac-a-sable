import { useState, type ComponentProps } from 'react'
import { Input } from '@components/base'
import { Modal } from '@components/modal/Modal'

export type LoginModalProps = {
  isOpen: boolean
  /** Appelé après annulation, validation réussie ou fermeture équivalente. */
  onClose: () => void
  onValidate: (credentials: { username: string; password: string }) => void
}

export function LoginModal({ isOpen, onClose, onValidate }: LoginModalProps) {
  type FormSubmitEvent = Parameters<NonNullable<ComponentProps<'form'>['onSubmit']>>[0]

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false)

  const isUsernameMissing = hasTriedSubmit && !username.trim()
  const isPasswordMissing = hasTriedSubmit && !password.trim()

  const close = () => {
    onClose()
    setHasTriedSubmit(false)
    setUsername('')
    setPassword('')
  }

  const handleValidate = () => {
    setHasTriedSubmit(true)

    // En plus de `required`, on protège côté React (jsdom / tests).
    if (!username.trim() || !password.trim()) {
      return
    }

    onValidate({ username, password })
    close()
  }

  const handleSubmit = (e: FormSubmitEvent) => {
    e.preventDefault()
    handleValidate()
  }

  return (
    <Modal
      isOpen={isOpen}
      title="Connexion"
      onCancel={close}
      onValidate={handleValidate}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nom d'utilisateur"
          name="username"
          type="text"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          errorMessage={
            isUsernameMissing ? "Le nom d'utilisateur est obligatoire." : undefined
          }
        />
        <Input
          label="Mot de passe"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          errorMessage={isPasswordMissing ? 'Le mot de passe est obligatoire.' : undefined}
        />
      </form>
    </Modal>
  )
}
