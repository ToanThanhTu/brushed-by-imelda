import Link from 'next/link'

import { cn } from '@/lib/cn'

interface LogoProps {
  prefix: string
  name: string
  /** Light sits on the dark footer. */
  tone?: 'dark' | 'light'
  className?: string
}

export function Logo({ prefix, name, tone = 'dark', className }: LogoProps) {
  const light = tone === 'light'
  return (
    <Link
      href="/"
      className={cn(
        'inline-flex flex-col gap-1 leading-none no-underline',
        light ? 'items-start text-on-deep hover:text-white' : 'items-center',
        className,
      )}
    >
      <span
        className={cn(
          'font-sans text-[0.625rem] tracking-[0.34em] uppercase',
          light ? 'text-on-deep-muted' : 'pl-[0.34em] text-muted',
        )}
      >
        {prefix}
      </span>
      <span
        className={cn(
          'font-serif font-medium italic',
          light ? 'text-[2.875rem]' : 'text-[2rem] sm:text-[2.375rem]',
        )}
      >
        {name}
      </span>
    </Link>
  )
}
