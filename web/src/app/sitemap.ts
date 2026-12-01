import type { MetadataRoute } from 'next'

import { SITE_ROUTES } from '@/constants/navigation'
import { absoluteUrl } from '@/lib/url'

// Required: a static export has no request time, and the build fails without it.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return SITE_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.7,
  }))
}
