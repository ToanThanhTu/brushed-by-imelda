import 'server-only'

import { cache } from 'react'

import { isProduction } from '@/lib/env'

import { sanityClient } from './client'
import { assertNoPlaceholders } from './placeholders'

/**
 * The single way the site reads from Sanity: build time only, published content only.
 * React's cache() means the layout, a page and its generateMetadata share one request.
 */
export const sanityFetch = cache(async function sanityFetch<T>(query: string): Promise<T> {
  const result = await sanityClient.fetch<T>(query)
  assertNoPlaceholders(result, isProduction)
  return result
})
