/**
 * Runs before every `next build`.
 *
 * While prerendering, Next.js stores each fetch() response in .next/cache/fetch-cache so its
 * export workers can share them, and a later build treats those entries as still fresh. Cloudflare
 * Workers Builds keeps .next/cache between builds, so without this a rebuild triggered by a
 * Sanity publish would ship the previous content. The Sanity fetch cannot opt out with
 * `cache: 'no-store'` instead: that marks the route dynamic, which a static export rejects.
 *
 * Only the fetch cache goes; the Turbopack compile cache next to it is what makes builds fast.
 */
import { rmSync } from 'node:fs'

rmSync(new URL('../.next/cache/fetch-cache', import.meta.url), { recursive: true, force: true })
