import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('rend le contenu et les classes du variant primary par defaut', () => {
    render(<Button>Clique moi</Button>)

    const button = screen.getByRole('button', { name: 'Clique moi' })

    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('bg-button-primary')
    expect(button).toHaveClass('text-button-primary-foreground')
  })

  it('utilise le variant secondary quand type est secondary', () => {
    render(<Button type="secondary">Secondaire</Button>)

    const button = screen.getByRole('button', { name: 'Secondaire' })

    expect(button).toHaveClass('border-button-secondary-border')
    expect(button).toHaveClass('text-button-secondary-foreground')
  })

  it('utilise button comme type HTML natif par defaut', () => {
    render(<Button>Action</Button>)

    expect(screen.getByRole('button', { name: 'Action' })).toHaveAttribute(
      'type',
      'button',
    )
  })

  it('permet de surcharger le type HTML natif via buttonType', () => {
    render(<Button buttonType="submit">Envoyer</Button>)

    expect(screen.getByRole('button', { name: 'Envoyer' })).toHaveAttribute(
      'type',
      'submit',
    )
  })

  it('fusionne la className personnalisee avec les classes du variant', () => {
    render(<Button className="w-full">Largeur complete</Button>)

    const button = screen.getByRole('button', { name: 'Largeur complete' })

    expect(button).toHaveClass('w-full')
    expect(button).toHaveClass('bg-button-primary')
  })

  it('appelle onClick quand le bouton est clique', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick}>Cliquer</Button>)

    await user.click(screen.getByRole('button', { name: 'Cliquer' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("n'appelle pas onClick lorsque le bouton est desactive", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(
      <Button disabled onClick={onClick}>
        Inactif
      </Button>,
    )

    await user.click(screen.getByRole('button', { name: 'Inactif' }))

    expect(onClick).not.toHaveBeenCalled()
  })
})
