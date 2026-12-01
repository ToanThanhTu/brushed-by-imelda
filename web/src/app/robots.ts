import type { MetadataRoute } from 'next'

import { isProduction } from '@/lib/env'
import { absoluteUrl } from '@/lib/url'

// Required: a static export has no request time, and the build fails without it.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
