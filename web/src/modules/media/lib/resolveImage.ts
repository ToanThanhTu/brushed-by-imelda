import 'server-only'

import { ImageEntity } from '../entities/image'
import type { ResolvedImage } from '../entities/resolvedImage'
import { imageBuilder } from './imageBuilder'

/** Base size baked into the URL; the loader rescales it for each srcset width. */
const BASE_WIDTH = 1600

/**
 * Crops a photo to `aspect` (width / height) around its focal point, or keeps Imelda's own
 * crop when no aspect is given. Returns null when no photo has been uploaded.
 */
export function resolveImage(image: ImageEntity | null, aspect?: number): ResolvedImage | null {
  if (!image) return null

  const width = BASE_WIDTH
  const height = Math.round(width / (aspect ?? ImageEntity.aspectRatio(image)))

  return {
    src: imageBuilder(image).width(width).height(height).url(),
    width,
    height,
    alt: image.alt,
    lqip: image.lqip,
  }
}
