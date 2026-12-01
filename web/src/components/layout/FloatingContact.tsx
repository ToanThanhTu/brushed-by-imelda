'use client'

import { usePathname } from 'next/navigation'

import { Icon } from '../ui/Icon'

interface FloatingContactProps {
  href: string
  channel: 'whatsapp' | 'instagram'
}

/**
 * Phones only: the header has no room for the Enquire button there, so this takes its place.
 * Hidden on the contact page, where it would only cover the form.
 */
export function FloatingContact({ href, channel }: FloatingContactProps) {
  const pathname = usePathname()
  if (pathname === '/contact') return null

  const label = channel === 'whatsapp' ? 'Message on WhatsApp' : 'Message on Instagram'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-accent text-white shadow-[0_6px_20px_rgb(46_34_32/0.25)] hover:bg-accent-dark hover:text-white sm:hidden"
    >
      <Icon
        name={channel === 'whatsapp' ? 'chat' : 'instagram'}
        className="size-6"
        strokeWidth={1.6}
      />
    </a>
  )
}
