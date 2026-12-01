import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

export type ExternalHref = `https://${string}` | `mailto:${string}`
export type Href = Route | ExternalHref

interface SmartLinkProps {
  href: Href
  className?: string
  children: ReactNode
  'aria-label'?: string
}

/**
 * Every link on the site goes through here: site pages use next/link (prefetching, client-side
 * navigation); WhatsApp, Instagram and email links are plain anchors, and web links open in a
 * new tab with a hint so screen reader users are not surprised.
 */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  if (href.startsWith('/')) {
    return (
      <Link href={href as Route} {...props}>
        {children}
      </Link>
    )
  }

  const opensNewTab = href.startsWith('https://')
  return (
    <a
      href={href}
      {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
      {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
