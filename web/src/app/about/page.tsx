import type { Metadata } from 'next'

import { CredentialsSection } from '@/components/sections/CredentialsSection'
import { CtaBand } from '@/components/sections/CtaBand'
import { OnLocationSection } from '@/components/sections/OnLocationSection'
import { PageHero } from '@/components/sections/PageHero'
import { StepsSection } from '@/components/sections/StepsSection'
import { StorySection } from '@/components/sections/StorySection'
import { getAboutPage } from '@/modules/pages'
import { buildMetadata, getSiteSettings } from '@/modules/site'

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([getSiteSettings(), getAboutPage()])
  return buildMetadata({
    settings,
    seo: page.seo,
    title: `About ${settings.artistName}`,
    path: '/about',
  })
}

export default async function About() {
  const [settings, page] = await Promise.all([getSiteSettings(), getAboutPage()])
  return (
    <>
      <PageHero hero={page.hero} />
      <StorySection section={page.story} signature={settings.artistName} />
      <StepsSection
        intro={page.philosophy.intro}
        items={page.philosophy.values}
        columns={3}
        tone="surface"
      />
      <OnLocationSection section={page.onLocation} />
      <CredentialsSection section={page.credentials} />
      <CtaBand cta={settings.cta} />
    </>
  )
}
