import type { ReactNode } from 'react'

import type { SiteSettingsEntity } from '@/modules/site'

import { Icon, type IconName } from '../ui/Icon'
import { type Href, SmartLink } from '../ui/SmartLink'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-line-strong pt-5 first:border-t-0 first:pt-0">
      <h2 className="caps text-muted">{title}</h2>
      {children}
    </div>
  )
}

function ChannelLink({
  href,
  icon,
  children,
}: {
  href: Href
  icon: IconName
  children: ReactNode
}) {
  return (
    <SmartLink
      href={href}
      className="inline-flex min-h-11 items-center gap-3 font-serif text-[1.375rem] leading-[1.3] no-underline"
    >
      <Icon name={icon} className="size-5 text-accent" />
      <span className="underline decoration-line-strong underline-offset-4">{children}</span>
    </SmartLink>
  )
}

/** Every way to reach Imelda, so the page still works for anyone who skips the form. */
export function ContactDetails({ settings }: { settings: SiteSettingsEntity }) {
  const { whatsapp, instagram, email } = settings
  return (
    <aside
      aria-label="Contact details"
      className="flex min-w-0 flex-[1_1_20rem] flex-col gap-7 bg-surface p-6 sm:p-8"
    >
      {(whatsapp || instagram || email) && (
        <Block title="Message me directly">
          {whatsapp && (
            <ChannelLink href={whatsapp.links.general} icon="chat">
              WhatsApp
            </ChannelLink>
          )}
          {instagram && (
            <ChannelLink href={instagram.url} icon="instagram">
              @{instagram.handle}
            </ChannelLink>
          )}
          {email && (
            <ChannelLink href={`mailto:${email}`} icon="mail">
              {email}
            </ChannelLink>
          )}
          {settings.replyTime && (
            <p className="text-sm tracking-[0.03em] text-muted">
              I usually reply within {settings.replyTime}.
            </p>
          )}
        </Block>
      )}

      <Block title="Where">
        <p className="font-serif text-[1.375rem] leading-[1.3]">
          {settings.city}, {settings.region}
        </p>
        {settings.serviceAreas.length > 0 && (
          <p className="text-sm tracking-[0.03em] text-muted">
            {settings.serviceAreas.join(' · ')}
          </p>
        )}
        {settings.travelNote && (
          <p className="text-sm tracking-[0.03em] text-muted">{settings.travelNote}</p>
        )}
      </Block>

      {settings.availability.length > 0 && (
        <Block title="Availability">
          <dl className="flex flex-col gap-1.5">
            {settings.availability.map((row) => (
              <div key={row.key} className="flex justify-between gap-4 text-[0.9375rem]">
                <dt className="text-soft">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      )}
    </aside>
  )
}
