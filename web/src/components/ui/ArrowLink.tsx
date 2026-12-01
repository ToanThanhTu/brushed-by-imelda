import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Icon } from './Icon'
import { type Href, SmartLink } from './SmartLink'

interface ArrowLinkProps {
  href: Href
  className?: string
  children: ReactNode
}

export function ArrowLink({ href, className, children }: ArrowLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn(
        'group inline-flex min-h-11 items-center gap-3 self-start border-b border-current text-[0.8125rem] tracking-[0.2em] uppercase no-underline',
        className,
      )}
    >
      {children}
      <Icon
        name="arrowRight"
        className="size-[1.125rem] transition-transform duration-200 group-hover:translate-x-1"
      />
    </SmartLink>
  )
}
