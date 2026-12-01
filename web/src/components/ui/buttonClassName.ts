import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'light'
export type ButtonSize = 'md' | 'sm'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-dark hover:text-white',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-bg',
  light: 'bg-bg text-ink hover:bg-white hover:text-ink',
}

const SIZES: Record<ButtonSize, string> = {
  md: 'min-h-13 px-9',
  sm: 'min-h-11 px-6',
}

/** Shared by <button> and link buttons, so both look identical. */
export function buttonClassName(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(
    'inline-flex cursor-pointer items-center justify-center gap-3 rounded-full text-[0.8125rem] tracking-[0.2em] uppercase no-underline transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
}
