import 'server-only'

import type { ImageEntity } from '../entities/image'
import { imageBuilder } from './imageBuilder'

/**
 * Sharing previews are fetched directly by WhatsApp and Facebook, not through next/image, so
 * the URL carries its own size and a JPEG format those crawlers reliably accept.
 */
export function ogImageUrl(image: ImageEntity): string {
  return imageBuilder(image).width(1200).height(630).format('jpg').quality(80).url()
}
