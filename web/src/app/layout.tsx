import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import type { ReactNode } from 'react'

import { FloatingContact } from '@/components/layout/FloatingContact'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { SkipLink } from '@/components/layout/SkipLink'
import { Topline } from '@/components/layout/Topline'
import { JsonLd } from '@/components/seo/JsonLd'
import { BRAND } from '@/constants/palette'
import { env, isProduction } from '@/lib/env'
import { absoluteUrl } from '@/lib/url'
import { getSiteSettings, localBusinessJsonLd, SiteSettingsEntity } from '@/modules/site'

import './globals.css'

// Self-hosted at build time: no request to Google from visitors, and no font flash.
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: BRAND.bg,
  colorScheme: 'light',
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    metadataBase: new URL(env.SITE_URL),
    title: {
      default: SiteSettingsEntity.defaultTitle(settings),
      template: `%s | ${settings.brandName}`,
    },
    description: settings.defaultSeo.description ?? settings.tagline ?? undefined,
    applicationName: settings.brandName,
    // Preview and local builds stay out of search results.
    robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
    formatDetection: { telephone: false, email: false, address: false },
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings()
  const floating = settings.whatsapp
    ? { href: settings.whatsapp.links.general, channel: 'whatsapp' as const }
    : settings.instagram
      ? { href: settings.instagram.url, channel: 'instagram' as const }
      : null

  return (
    <html lang="en-AU" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <SkipLink />
        <div id="top">
          <Topline text={settings.topline} />
          <Header settings={settings} />
        </div>
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer settings={settings} />
        {floating && <FloatingContact {...floating} />}
        <JsonLd data={localBusinessJsonLd(settings, absoluteUrl('/'))} />
      </body>
    </html>
  )
}
