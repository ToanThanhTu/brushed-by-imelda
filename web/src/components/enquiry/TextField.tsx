import type { InputHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

import { cn } from '@/lib/cn'

import { FieldError } from './FieldError'
import { RequiredMark } from './RequiredMark'

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'name' | 'className' | 'required'
>

interface TextFieldProps extends NativeInputProps {
  id: string
  label: string
  registration: UseFormRegisterReturn
  hint?: string
  error?: string
  required?: boolean
  /** Renders a resizable <textarea> instead of an <input>. */
  multiline?: boolean
  rows?: number
  className?: string
}

const CONTROL =
  'min-h-12 w-full rounded-none border-0 border-b border-field bg-transparent px-0.5 text-[1.125rem] text-ink outline-none transition-colors focus:border-b-2 focus:border-accent aria-[invalid=true]:border-danger'

/**
 * Label above, control, then hint and error, each tied to the control with aria-describedby.
 * The 2px accent underline is the focus indicator, standing in for the outline it replaces.
 */
export function TextField({
  id,
  label,
  registration,
  hint,
  error,
  required,
  multiline,
  rows = 4,
  className,
  ...inputProps
}: TextFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  const shared = {
    id,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  }

  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label htmlFor={id} className="caps text-muted">
        {label}
        {required && <RequiredMark />}
      </label>
      {multiline ? (
        <textarea
          rows={rows}
          className={cn(CONTROL, 'resize-y py-2.5')}
          {...shared}
          {...registration}
        />
      ) : (
        <input className={CONTROL} {...inputProps} {...shared} {...registration} />
      )}
      {hint && (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && errorId && <FieldError id={errorId} message={error} />}
    </div>
  )
}
