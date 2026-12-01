import type { Metadata } from 'next'

import { ArtistIntro } from '@/components/sections/ArtistIntro'
import { CtaBand } from '@/components/sections/CtaBand'
import { FeaturedWork } from '@/components/sections/FeaturedWork'
import { HomeHero } from '@/components/sections/HomeHero'
import { InclusiveSection } from '@/components/sections/InclusiveSection'
import { SignatureServices } from '@/components/sections/SignatureServices'
import { Statement } from '@/components/sections/Statement'
import { StepsSection } from '@/components/sections/StepsSection'
import { Testimonials } from '@/components/sections/Testimonials'
import { getHomePage } from '@/modules/pages'
import { buildMetadata, getSiteSettings } from '@/modules/site'

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([getSiteSettings(), getHomePage()])
  return buildMetadata({ settings, seo: page.seo, path: '/' })
}

export default async function Home() {
  const [settings, page] = await Promise.all([getSiteSettings(), getHomePage()])
  return (
    <>
      <HomeHero hero={page.hero} />
      {page.statement && (
        <Statement
          text={page.statement}
          signature={`${settings.artistName}, ${settings.descriptor.toLowerCase()}`}
        />
      )}
      <SignatureServices intro={page.servicesSection} categories={page.services} />
      <StepsSection
        intro={page.experience.intro}
        items={page.experience.steps}
        columns={4}
        tone="ruled"
      />
      <InclusiveSection section={page.inclusive} />
      <ArtistIntro section={page.artist} />
      <FeaturedWork intro={page.recentWorkSection} items={page.featuredWork} />
      <Testimonials intro={page.testimonialsSection} items={page.testimonials} />
      <CtaBand cta={settings.cta} />
    </>
  )
}
