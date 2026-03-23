import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from './Modal'

describe('Modal', () => {
  it('ne rend rien lorsque isOpen est false', () => {
    const { container } = render(
      <Modal
        isOpen={false}
        title="Titre"
        onCancel={() => {}}
        onValidate={() => {}}
      >
        Contenu
      </Modal>,
    )

    expect(container.firstChild).toBeNull()
  })

  it('affiche le titre, le contenu et les boutons lorsque isOpen est true', () => {
    render(
      <Modal
        isOpen
        title="Ma modale"
        onCancel={() => {}}
        onValidate={() => {}}
      >
        <p>Texte du corps</p>
      </Modal>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Ma modale' })).toBeInTheDocument()
    expect(screen.getByText('Texte du corps')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Annuler' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Valider' })).toBeInTheDocument()
  })

  it('permet de personnaliser les libelles des boutons', () => {
    render(
      <Modal
        isOpen
        title="Ma modale"
        cancelLabel="Plus tard"
        validateLabel="Envoyer"
        onCancel={() => {}}
        onValidate={() => {}}
      >
        <p>Contenu</p>
      </Modal>,
    )

    expect(screen.getByRole('button', { name: 'Plus tard' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Envoyer' })).toBeInTheDocument()
  })

  it('appelle onCancel lors du clic sur Annuler', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()

    render(
      <Modal isOpen title="T" onCancel={onCancel} onValidate={() => {}}>
        x
      </Modal>,
    )

    await user.click(screen.getByRole('button', { name: 'Annuler' }))

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('appelle onValidate lors du clic sur Valider', async () => {
    const user = userEvent.setup()
    const onValidate = vi.fn()

    render(
      <Modal isOpen title="T" onCancel={() => {}} onValidate={onValidate}>
        x
      </Modal>,
    )

    await user.click(screen.getByRole('button', { name: 'Valider' }))

    expect(onValidate).toHaveBeenCalledTimes(1)
  })

  it('appelle onCancel lors du clic sur le fond (hors du panneau)', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()

    render(
      <Modal isOpen title="T" onCancel={onCancel} onValidate={() => {}}>
        x
      </Modal>,
    )

    const dialog = screen.getByRole('dialog')
    const backdrop = dialog.parentElement
    expect(backdrop).not.toBeNull()
    await user.click(backdrop!)

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('appelle onCancel lors de la touche Echap', () => {
    const onCancel = vi.fn()

    render(
      <Modal isOpen title="T" onCancel={onCancel} onValidate={() => {}}>
        x
      </Modal>,
    )

    fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' })

    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it("n'appelle pas onCancel via Echap lorsque la modale est fermee", () => {
    const onCancel = vi.fn()

    render(
      <Modal
        isOpen={false}
        title="T"
        onCancel={onCancel}
        onValidate={() => {}}
      >
        x
      </Modal>,
    )

    fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' })

    expect(onCancel).not.toHaveBeenCalled()
  })

  it('ne propage pas le clic du panneau vers le fond (pas de fermeture)', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()

    render(
      <Modal isOpen title="T" onCancel={onCancel} onValidate={() => {}}>
        x
      </Modal>,
    )

    await user.click(screen.getByRole('dialog'))

    expect(onCancel).not.toHaveBeenCalled()
  })
})
