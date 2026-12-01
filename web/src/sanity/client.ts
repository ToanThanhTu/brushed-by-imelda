import 'server-only'

import { createClient } from 'next-sanity'

import { env } from '@/lib/env'

export const sanityClient = createClient({
  projectId: env.SANITY_PROJECT_ID,
  dataset: env.SANITY_DATASET,
  apiVersion: '2026-11-01',
  // Builds start seconds after a publish webhook fires, when the API CDN can still be stale.
  useCdn: false,
  // Drafts never reach the website; the dataset is public, so no token is needed either.
  perspective: 'published',
})
