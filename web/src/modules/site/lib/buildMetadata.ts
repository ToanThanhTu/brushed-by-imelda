import 'server-only'

import type { Metadata } from 'next'

import { ogImageUrl } from '@/modules/media'

import type { SeoEntity } from '../entities/seo'
import { SiteSettingsEntity } from '../entities/siteSettings'

interface BuildMetadataInput {
  settings: SiteSettingsEntity
  /** The page's own "Search & sharing" fields from the CMS. */
  seo: SeoEntity
  /** Fallback page title when the CMS leaves it empty. Omit on the home page. */
  title?: string
  description?: string
  path: string
}

/**
 * Next shallow-merges metadata, so a page that sets its own openGraph object silently drops
 * the layout's og:image. Building the whole object here, every time, prevents that.
 */
export function buildMetadata({
  settings,
  seo,
  title,
  description,
  path,
}: BuildMetadataInput): Metadata {
  const pageTitle = seo.title ?? title ?? null
  const fullTitle = pageTitle
    ? `${pageTitle} | ${settings.brandName}`
    : SiteSettingsEntity.defaultTitle(settings)
  const pageDescription =
    seo.description ??
    description ??
    settings.defaultSeo.description ??
    settings.tagline ??
    undefined

  const image = seo.image ?? settings.defaultSeo.image
  const images = [
    image
      ? { url: ogImageUrl(image), width: 1200, height: 630, alt: image.alt || settings.brandName }
      : { url: '/og.png', width: 1200, height: 630, alt: settings.brandName },
  ]

  return {
    title: { absolute: fullTitle },
    description: pageDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: settings.brandName,
      url: path,
      title: fullTitle,
      description: pageDescription,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: pageDescription,
      images: images.map((entry) => entry.url),
    },
  }
}
