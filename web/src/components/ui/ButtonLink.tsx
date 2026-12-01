import type { ReactNode } from 'react'

import { buttonClassName, type ButtonSize, type ButtonVariant } from './buttonClassName'
import { type Href, SmartLink } from './SmartLink'

interface ButtonLinkProps {
  href: Href
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function ButtonLink({ href, variant, size, className, children }: ButtonLinkProps) {
  return (
    <SmartLink href={href} className={buttonClassName(variant, size, className)}>
      {children}
    </SmartLink>
  )
}
