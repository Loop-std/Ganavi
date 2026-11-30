import { ChevronDown } from 'lucide-react'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { fieldClass } from './fieldStyles.ts'

type Option = {
  value: string
  label: string
}

type Props = {
  label: string
  registration: UseFormRegisterReturn
  options: readonly Option[]
  error?: string
  hint?: string
}

export function SelectField({ label, registration, options, error, hint }: Props) {
  const id = registration.name
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ')

  return (
    <div>
      <label htmlFor={id} className="font-sans text-sm text-espresso/75">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className={`${fieldClass} appearance-none pr-8`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          {...registration}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.25}
          className="pointer-events-none absolute right-0 bottom-3.5 size-4 text-espresso/50"
        />
      </div>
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
