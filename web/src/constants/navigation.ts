import type { Route } from 'next'

export interface NavItem {
  href: Route
  label: string
}

/** Header and footer navigation. The /gallery route is labelled "Portfolio" on purpose. */
export const NAV_ITEMS: NavItem[] = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

/** Every page, for the sitemap. */
export const SITE_ROUTES: Route[] = ['/', '/about', '/services', '/gallery', '/contact']
