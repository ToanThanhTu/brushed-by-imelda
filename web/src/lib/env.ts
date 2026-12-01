import 'server-only'

import * as z from 'zod'

const EnvSchema = z.object({
  SANITY_PROJECT_ID: z
    .string({ error: 'SANITY_PROJECT_ID is missing' })
    .regex(
      /^[a-z0-9-]+$/,
      'SANITY_PROJECT_ID looks wrong; find it at https://www.sanity.io/manage',
    ),
  SANITY_DATASET: z.string().min(1).default('production'),
  SITE_URL: z.url({ error: 'SITE_URL must be a full URL, e.g. https://brushedbyimelda.com.au' }),
  SITE_ENV: z.enum(['development', 'preview', 'production']).default('development'),
})

// Each variable is read by name so the build fails loudly, at startup, on anything missing.
const parsed = EnvSchema.safeParse({
  SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID,
  SANITY_DATASET: process.env.SANITY_DATASET,
  SITE_URL: process.env.SITE_URL,
  SITE_ENV: process.env.SITE_ENV,
})

if (!parsed.success) {
  throw new Error(
    `Invalid environment. Copy web/.env.example to web/.env.local and fill it in.\n${z.prettifyError(parsed.error)}`,
  )
}

export const env = parsed.data

/** Production builds are indexed by search engines and refuse to ship placeholder content. */
export const isProduction = env.SITE_ENV === 'production'
