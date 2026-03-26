import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginModal } from './LoginModal'

function LoginModalHarness({
  initiallyOpen = false,
  onValidate,
}: {
  initiallyOpen?: boolean
  onValidate: (credentials: { username: string; password: string }) => void
}) {
  const [open, setOpen] = useState(initiallyOpen)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Connexion
      </button>
      <LoginModal isOpen={open} onClose={() => setOpen(false)} onValidate={onValidate} />
    </>
  )
}

describe('LoginModal', () => {
  it('affiche la modale et les champs lorsque isOpen est true', () => {
    render(<LoginModal isOpen onClose={() => {}} onValidate={() => {}} />)

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByLabelText("Nom d'utilisateur")).toBeInTheDocument()
    expect(screen.getByLabelText('Mot de passe')).toBeInTheDocument()
  })

  it("n'affiche pas la modale lorsque isOpen est false", () => {
    render(<LoginModal isOpen={false} onClose={() => {}} onValidate={() => {}} />)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('ouvre la modale au clic sur Connexion (via le parent)', async () => {
    const user = userEvent.setup()

    render(
      <LoginModalHarness
        onValidate={() => {}}
      />,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Connexion' }))

    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('appelle onValidate avec username/password puis ferme la modale', async () => {
    const user = userEvent.setup()
    const onValidate = vi.fn()

    render(<LoginModalHarness onValidate={onValidate} />)

    await user.click(screen.getByRole('button', { name: 'Connexion' }))

    await user.type(screen.getByLabelText("Nom d'utilisateur"), 'alice')
    await user.type(screen.getByLabelText('Mot de passe'), 'secret')

    await user.click(screen.getByRole('button', { name: 'Valider' }))

    expect(onValidate).toHaveBeenCalledTimes(1)
    expect(onValidate).toHaveBeenCalledWith({ username: 'alice', password: 'secret' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it("n'appelle pas onValidate et ne ferme pas la modale quand les champs sont vides", async () => {
    const user = userEvent.setup()
    const onValidate = vi.fn()

    render(<LoginModalHarness onValidate={onValidate} />)

    await user.click(screen.getByRole('button', { name: 'Connexion' }))

    await user.click(screen.getByRole('button', { name: 'Valider' }))

    expect(onValidate).not.toHaveBeenCalled()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText("Le nom d'utilisateur est obligatoire.")).toBeInTheDocument()
    expect(screen.getByText('Le mot de passe est obligatoire.')).toBeInTheDocument()
  })
})
