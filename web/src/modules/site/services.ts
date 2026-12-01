import 'server-only'

import { isProduction } from '@/lib/env'
import { sanityFetch } from '@/sanity/fetch'
import type { SiteSettingsQueryResult } from '@/sanity/types.gen'

import { SiteSettingsEntity } from './entities/siteSettings'
import { assertLaunchReady } from './lib/assertLaunchReady'
import { siteSettingsQuery } from './queries'

export async function getSiteSettings(): Promise<SiteSettingsEntity> {
  const json = await sanityFetch<SiteSettingsQueryResult>(siteSettingsQuery)
  if (!json) {
    throw new Error(
      'Site settings are missing from Sanity. Run `pnpm seed` once to create the starting content.',
    )
  }
  const settings = SiteSettingsEntity.fromJson(json)
  assertLaunchReady(settings, isProduction)
  return settings
}
