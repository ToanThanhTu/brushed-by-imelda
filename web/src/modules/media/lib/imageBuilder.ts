import 'server-only'

import { createImageUrlBuilder } from '@sanity/image-url'

import { env } from '@/lib/env'

import type { ImageEntity } from '../entities/image'

const builder = createImageUrlBuilder({
  projectId: env.SANITY_PROJECT_ID,
  dataset: env.SANITY_DATASET,
})

/**
 * Starts a URL for an image with Imelda's crop and focal point attached. The hotspot is only
 * honoured once BOTH width and height are set, so every caller must set both.
 */
export function imageBuilder(image: ImageEntity) {
  return builder.image({
    asset: { _ref: image.assetId },
    ...(image.crop ? { crop: image.crop } : {}),
    ...(image.hotspot ? { hotspot: image.hotspot } : {}),
  })
}
