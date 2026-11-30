import type { UseFormRegisterReturn } from 'react-hook-form'
import { fieldClass } from './fieldStyles.ts'

type Props = {
  label: string
  registration: UseFormRegisterReturn
  error?: string
  hint?: string
  fileName?: string
}

export function FileField({ label, registration, error, hint, fileName }: Props) {
  const id = registration.name
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')

  return (
    <div>
      <label htmlFor={id} className="font-sans text-sm text-espresso/75">
        {label}
      </label>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className={`${fieldClass} file:mr-4 file:border-0 file:bg-transparent file:font-sans file:text-sm file:text-wine`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        {...registration}
      />
      {fileName ? <p className="mt-2 font-sans text-sm text-espresso/70">{fileName}</p> : null}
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
