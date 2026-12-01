import type { Metadata } from 'next'

import { type EnquiryChannel, EnquiryForm } from '@/components/enquiry/EnquiryForm'
import { ContactDetails } from '@/components/sections/ContactDetails'
import { FaqSection } from '@/components/sections/FaqSection'
import { PageHero } from '@/components/sections/PageHero'
import { StepsSection } from '@/components/sections/StepsSection'
import { JsonLd } from '@/components/seo/JsonLd'
import { faqJsonLd, getContactPage } from '@/modules/pages'
import { buildMetadata, getSiteSettings, type SiteSettingsEntity } from '@/modules/site'

/** WhatsApp first, email as the fallback; with neither, the page leads with direct links. */
function enquiryChannel(settings: SiteSettingsEntity): EnquiryChannel | null {
  if (settings.whatsapp) return { kind: 'whatsapp', number: settings.whatsapp.number }
  if (settings.email) return { kind: 'email', address: settings.email }
  return null
}

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([getSiteSettings(), getContactPage()])
  return buildMetadata({
    settings,
    seo: page.seo,
    title: 'Enquire About Your Date',
    path: '/contact',
  })
}

export default async function Contact() {
  const [settings, page] = await Promise.all([getSiteSettings(), getContactPage()])
  const channel = enquiryChannel(settings)

  return (
    <>
      <PageHero hero={page.hero} />
      <section className="section-tight">
        <div className="page-wrap flex flex-wrap items-start gap-[clamp(2.5rem,6vw,6rem)]">
          {channel && (
            <EnquiryForm
              artistName={settings.artistName}
              channel={channel}
              serviceOptions={page.serviceOptions}
              note={page.formNote}
            />
          )}
          <ContactDetails settings={settings} />
        </div>
      </section>
      <StepsSection
        intro={page.booking.intro}
        items={page.booking.steps}
        columns={3}
        tone="surface"
      />
      <FaqSection section={page.faq} />
      {page.faq.items.length > 0 && <JsonLd data={faqJsonLd(page.faq.items)} />}
    </>
  )
}
