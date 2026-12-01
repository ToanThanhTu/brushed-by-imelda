import type { SiteSettingsQueryResult } from '@/sanity/types.gen'

export type SiteSettingsModel = NonNullable<SiteSettingsQueryResult>

/** Every page projects its SEO with the same seoFragment, so they all share this shape. */
export type SeoModel = NonNullable<SiteSettingsModel['defaultSeo']>
