import type { ButtonHTMLAttributes } from 'react'

const typeClasses: Record<'primary' | 'secondary', string> = {
  primary:
    'rounded-lg bg-button-primary px-4 py-2 text-sm font-medium text-button-primary-foreground transition hover:bg-button-primary-hover disabled:cursor-not-allowed disabled:opacity-50',
  secondary:
    'rounded-lg border border-button-secondary-border px-4 py-2 text-sm font-medium text-button-secondary-foreground transition hover:bg-button-secondary-hover disabled:cursor-not-allowed disabled:opacity-50',
}

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  /** Style visuel : primaire (fond sombre) ou secondaire (bordure). */
  type?: 'primary' | 'secondary'
  /** Comportement natif HTML (`button`, `submit`, `reset`). */
  buttonType?: ButtonHTMLAttributes<HTMLButtonElement>['type']
}

export function Button({
  type = 'primary',
  buttonType = 'button',
  className,
  ...props
}: ButtonProps) {
  const variantClass = typeClasses[type]
  const mergedClassName = [variantClass, className].filter(Boolean).join(' ')

  return (
    <button type={buttonType} className={mergedClassName} {...props} />
  )
}
