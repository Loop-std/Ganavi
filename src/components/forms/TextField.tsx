import type { UseFormRegisterReturn } from 'react-hook-form'
import { cn } from '@/utils/cn.ts'
import { fieldClass } from './fieldStyles.ts'

type Props = {
  label: string
  registration: UseFormRegisterReturn
  error?: string
  hint?: string
  type?: 'text' | 'email' | 'tel' | 'date'
  autoComplete?: string
  multiline?: boolean
  rows?: number
}

export function TextField({
  label,
  registration,
  error,
  hint,
  type = 'text',
  autoComplete,
  multiline = false,
  rows = 5,
}: Props) {
  const id = registration.name
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')

  const shared = {
    id,
    className: cn(fieldClass, multiline && 'resize-y'),
    autoComplete,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
    ...registration,
  }

  return (
    <div>
      <label htmlFor={id} className="font-sans text-sm text-espresso/75">
        {label}
      </label>
      {multiline ? <textarea rows={rows} {...shared} /> : <input type={type} {...shared} />}
      {hint ? (
        <p id={hintId} className="mt-2 font-sans text-sm text-espresso/75">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-2 font-sans text-sm text-wine">
          {error}
        </p>
      ) : null}
    </div>
  )
}
