import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('affiche le label et lie le champ via htmlFor / id', () => {
    render(<Input label="Email" name="email" />)

    const field = screen.getByRole('textbox', { name: 'Email' })
    expect(field).toBeInTheDocument()
    expect(field).toHaveAttribute('name', 'email')
  })

  it('propage onChange lors de la saisie', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<Input label="Nom" onChange={onChange} />)

    const field = screen.getByRole('textbox', { name: 'Nom' })
    await user.type(field, 'bob')

    expect(onChange).toHaveBeenCalled()
  })

  it('respecte un id fourni explicitement', () => {
    render(<Input id="custom-id" label="Champ" />)

    const field = document.getElementById('custom-id')
    expect(field).not.toBeNull()
    expect(field?.tagName).toBe('INPUT')
  })

  it("affiche le message d'erreur sous le champ", () => {
    render(<Input label="Email" errorMessage="Champ obligatoire" />)

    expect(screen.getByText('Champ obligatoire')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  })
})
