import { NAV_ITEMS } from '@/constants/navigation'
import { cn } from '@/lib/cn'
import type { SiteSettingsEntity } from '@/modules/site'

import { ButtonLink } from '../ui/ButtonLink'
import { ActiveLink } from './ActiveLink'
import { Logo } from './Logo'

const NAV_LINK =
  'inline-block border-b border-transparent py-3 text-[0.8125rem] uppercase tracking-[0.12em] no-underline sm:tracking-[0.18em] aria-[current=page]:border-current'

/**
 * Phone: logo, then the four links underneath. Tablet: logo left, Enquire right, links below.
 * Desktop: links left, logo centred, Contact and Enquire right. With only four short links, an
 * inline row beats a drawer: no JavaScript, and every page stays one tap away.
 */
export function Header({ settings }: { settings: SiteSettingsEntity }) {
  return (
    <header className="page-wrap">
      <div className="grid grid-cols-1 items-center gap-x-4 border-b border-line pt-5 pb-1 sm:grid-cols-[1fr_auto] sm:py-6 lg:grid-cols-[1fr_auto_1fr]">
        <Logo
          prefix={settings.brandPrefix}
          name={settings.artistName}
          className="col-start-1 row-start-1 justify-self-center sm:justify-self-start lg:col-start-2 lg:justify-self-center"
        />

        <nav
          aria-label="Main"
          className="col-span-full row-start-2 lg:col-span-1 lg:col-start-1 lg:row-start-1"
        >
          <ul
            role="list"
            className="flex flex-wrap justify-center gap-x-[1.125rem] sm:gap-x-8 lg:justify-start"
          >
            {NAV_ITEMS.map((item) => (
              // Contact moves to the right-hand group on desktop.
              <li key={item.href} className={item.href === '/contact' ? 'lg:hidden' : undefined}>
                <ActiveLink href={item.href} className={NAV_LINK}>
                  {item.label}
                </ActiveLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center justify-end gap-7 sm:col-start-2 sm:row-start-1 sm:flex lg:col-start-3">
          <ActiveLink href="/contact" className={cn(NAV_LINK, 'hidden lg:inline-block')}>
            Contact
          </ActiveLink>
          <ButtonLink href="/contact" variant="outline" size="sm">
            Enquire
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
