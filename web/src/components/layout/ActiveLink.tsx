'use client'

import type { Route } from 'next'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

interface ActiveLinkProps {
  href: Route
  className?: string
  children: ReactNode
}

/** A nav link that marks the current page with aria-current, which the styles key off. */
export function ActiveLink({ href, className, children }: ActiveLinkProps) {
  const pathname = usePathname()
  return (
    <Link href={href} aria-current={pathname === href ? 'page' : undefined} className={className}>
      {children}
    </Link>
  )
}
