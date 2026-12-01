import 'server-only'

import { ogImageUrl } from '@/modules/media'

import type { SiteSettingsEntity } from '../entities/siteSettings'

/**
 * schema.org data for Google's local results. Built from the same settings as the visible page,
 * so the two can never disagree. No streetAddress: Imelda is mobile and works from home.
 */
export function localBusinessJsonLd(
  settings: SiteSettingsEntity,
  siteUrl: string,
): Record<string, unknown> {
  const image = settings.defaultSeo.image
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': new URL('/#business', siteUrl).toString(),
    name: settings.brandName,
    description: settings.tagline ?? undefined,
    url: siteUrl,
    image: image ? ogImageUrl(image) : new URL('/og.png', siteUrl).toString(),
    telephone: settings.whatsapp ? `+${settings.whatsapp.number}` : undefined,
    email: settings.email ?? undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: settings.city,
      addressRegion: settings.region,
      addressCountry: 'AU',
    },
    areaServed:
      settings.serviceAreas.length > 0
        ? settings.serviceAreas.map((name) => ({ '@type': 'Place', name }))
        : { '@type': 'City', name: settings.city },
    sameAs: settings.instagram ? [settings.instagram.url] : undefined,
    founder: { '@type': 'Person', name: settings.artistName },
  }
}
