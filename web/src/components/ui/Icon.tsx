import { cn } from '@/lib/cn'

/** Line icons on a shared 24px grid, drawn with currentColor so they follow the text colour. */
const PATHS = {
  arrowRight: 'M2 12h19M16 7l5 5-5 5',
  arrowUp: 'M12 21V4M7 9l5-5 5 5',
  chevronLeft: 'M15 5l-7 7 7 7',
  chevronRight: 'M9 5l7 7-7 7',
  close: 'M6 6l12 12M18 6 6 18',
  chat: 'M4 12a8 8 0 1 1 3.6 6.7L4 20l1.1-3.6A7.96 7.96 0 0 1 4 12z',
  instagram:
    'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zM12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zM17.25 6.75h.01',
  mail: 'M3.5 6h17v12h-17zM3.5 7l8.5 6 8.5-6',
  alert: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16.5h.01',
} as const

export type IconName = keyof typeof PATHS

interface IconProps {
  name: IconName
  className?: string
  strokeWidth?: number
}

export function Icon({ name, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('size-5 shrink-0', className)}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
