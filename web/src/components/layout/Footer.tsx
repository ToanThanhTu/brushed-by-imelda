import type { ReactNode } from 'react'

import { NAV_ITEMS } from '@/constants/navigation'
import type { SiteSettingsEntity } from '@/modules/site'

import { ButtonLink } from '../ui/ButtonLink'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'
import { Logo } from './Logo'

const LINK = 'no-underline hover:text-white hover:underline'

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 caps font-normal tracking-[0.2em] text-on-deep-muted">{title}</h2>
      <ul role="list" className="flex flex-col gap-2.5 text-[0.9375rem] font-light">
        {children}
      </ul>
    </div>
  )
}

export function Footer({ settings }: { settings: SiteSettingsEntity }) {
  const { whatsapp, instagram, email } = settings
  const hasContact = Boolean(whatsapp || instagram || email)

  return (
    <footer className="bg-deep pt-[clamp(4rem,8vw,6rem)] pb-8 text-on-deep">
      <div className="page-wrap">
        <div className="grid grid-cols-1 gap-8 pb-14 sm:grid-cols-3 sm:gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-5 sm:col-span-full lg:col-span-1">
            <Logo prefix={settings.brandPrefix} name={settings.artistName} tone="light" />
            {settings.tagline && (
              <p className="max-w-80 text-[0.9375rem] leading-[1.7] font-light text-on-deep-muted">
                {settings.tagline}
              </p>
            )}
            <ButtonLink href="/contact" variant="light">
              Enquire
            </ButtonLink>
          </div>

          <Column title="Explore">
            <li>
              <SmartLink href="/" className={LINK}>
                Home
              </SmartLink>
            </li>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <SmartLink href={item.href} className={LINK}>
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </Column>

          <Column title="Where">
            <li>
              {settings.city}, {settings.region}
            </li>
            {settings.serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
            {settings.travelNote && <li>{settings.travelNote}</li>}
          </Column>

          {hasContact && (
            <Column title="Get in touch">
              {whatsapp && (
                <li>
                  <SmartLink href={whatsapp.links.general} className={LINK}>
                    WhatsApp
                  </SmartLink>
                </li>
              )}
              {instagram && (
                <li>
                  <SmartLink href={instagram.url} className={LINK}>
                    Instagram @{instagram.handle}
                  </SmartLink>
                </li>
              )}
              {email && (
                <li>
                  <SmartLink href={`mailto:${email}`} className={LINK}>
                    {email}
                  </SmartLink>
                </li>
              )}
            </Column>
          )}
        </div>

        <div className="flex flex-col items-start gap-2 border-t border-deep-line pt-7 text-xs tracking-[0.16em] text-on-deep-muted uppercase sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <span>
            © {new Date().getFullYear()} {settings.brandName}
            {settings.abn && <> · ABN {settings.abn}</>}
          </span>
          <span>
            {settings.descriptor} in {settings.city}
          </span>
          <a
            href="#top"
            className="group mt-2 inline-flex min-h-11 items-center gap-3 text-on-deep no-underline hover:text-white sm:mt-0"
          >
            Back to top
            <span className="inline-flex size-10 items-center justify-center shape-arch border border-muted transition-colors group-hover:border-on-deep group-hover:bg-on-deep group-hover:text-deep">
              <Icon
                name="arrowUp"
                className="size-3.5 transition-transform group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
