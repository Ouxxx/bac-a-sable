import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

const inputClassName =
  'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-200'

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  /** Texte ou nœud affiché au-dessus du champ. */
  label: ReactNode
  /** Si omis, un id unique est généré via `useId` (évite les conflits entre plusieurs champs). */
  id?: string
  /** Classes sur le conteneur (label + input). */
  containerClassName?: string
  /** Classes supplémentaires sur le label. */
  labelClassName?: string
  /** Message d'erreur affiche sous l'input. */
  errorMessage?: ReactNode
}

export function Input({
  label,
  id: idProp,
  className,
  containerClassName,
  labelClassName,
  errorMessage,
  ...inputProps
}: InputProps) {
  const generatedId = useId()
  const id = idProp ?? generatedId

  return (
    <div
      className={['space-y-2', containerClassName].filter(Boolean).join(' ')}
    >
      <label
        htmlFor={id}
        className={[
          'block text-sm font-medium text-slate-900',
          labelClassName,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? `${id}-error` : undefined}
        className={[
          inputClassName,
          errorMessage ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...inputProps}
      />
      {/* Hauteur réservée pour éviter le décalage du layout quand le message apparaît */}
      <div className="min-h-5 text-sm leading-5">
        {errorMessage ? (
          <p id={`${id}-error`} className="m-0 text-red-600" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </div>
    </div>
  )
}
