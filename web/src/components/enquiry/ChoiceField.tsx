import type { UseFormRegisterReturn } from 'react-hook-form'

import { cn } from '@/lib/cn'

import { chipClassName } from '../ui/chipClassName'
import { FieldError } from './FieldError'
import { RequiredMark } from './RequiredMark'

export interface ChoiceOption {
  value: string
  label: string
}

interface ChoiceFieldProps {
  id: string
  legend: string
  options: ChoiceOption[]
  registration: UseFormRegisterReturn
  error?: string
  required?: boolean
  className?: string
}

/**
 * A radio group drawn as pills. Fewer than six options read faster as visible choices than
 * hidden in a <select>. The real radio stays in the accessibility tree (visually hidden, not
 * display: none), and the pill shows its checked and focus states.
 */
export function ChoiceField({
  id,
  legend,
  options,
  registration,
  error,
  required,
  className,
}: ChoiceFieldProps) {
  const errorId = error ? `${id}-error` : undefined
  return (
    <fieldset className={cn('min-w-0', className)} aria-describedby={errorId}>
      <legend className="mb-3 caps text-muted">
        {legend}
        {required && <RequiredMark />}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => {
          const optionId = `${id}-${index}`
          return (
            <div key={option.value}>
              <input
                type="radio"
                id={optionId}
                value={option.value}
                required={required}
                className="peer sr-only"
                {...registration}
              />
              <label
                htmlFor={optionId}
                className={chipClassName(
                  false,
                  // peer-checked:hover beats the unselected hover colours, or a hovered pill goes ink on ink.
                  'peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent peer-checked:hover:bg-ink peer-checked:hover:text-bg',
                )}
              >
                {option.label}
              </label>
            </div>
          )
        })}
      </div>
      {error && errorId && (
        <div className="mt-2">
          <FieldError id={errorId} message={error} />
        </div>
      )}
    </fieldset>
  )
}
