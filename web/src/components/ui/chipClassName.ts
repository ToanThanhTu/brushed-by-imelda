import { cn } from '@/lib/cn'

/** Pill buttons: the services jump links, portfolio filters and enquiry form choices. */
export function chipClassName(selected = false, className?: string): string {
  return cn(
    'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-5 text-xs tracking-[0.16em] uppercase no-underline transition-colors',
    selected
      ? 'border-ink bg-ink text-bg hover:text-bg'
      : 'border-chip text-ink hover:border-ink hover:text-ink',
    className,
  )
}
