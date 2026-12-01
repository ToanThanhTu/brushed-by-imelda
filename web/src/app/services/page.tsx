import type { Metadata } from 'next'

import { CtaBand } from '@/components/sections/CtaBand'
import { PageHero } from '@/components/sections/PageHero'
import { ServiceMenu } from '@/components/sections/ServiceMenu'
import { StepsSection } from '@/components/sections/StepsSection'
import { getServicesPage } from '@/modules/pages'
import { buildMetadata, getSiteSettings } from '@/modules/site'

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([getSiteSettings(), getServicesPage()])
  return buildMetadata({
    settings,
    seo: page.seo,
    title: 'Hair & Makeup Services and Pricing',
    path: '/services',
  })
}

export default async function Services() {
  const [settings, page] = await Promise.all([getSiteSettings(), getServicesPage()])
  return (
    <>
      <PageHero hero={page.hero} />
      <ServiceMenu categories={page.categories} extras={page.extras} />
      <StepsSection
        intro={page.policies.intro}
        items={page.policies.items}
        columns={2}
        numbered={false}
        tone="surface"
      />
      <CtaBand cta={settings.cta} />
    </>
  )
}
