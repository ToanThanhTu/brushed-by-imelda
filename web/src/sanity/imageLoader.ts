import type { ImageLoaderProps } from 'next/image'

const SANITY_CDN = 'https://cdn.sanity.io/'
const DEFAULT_QUALITY = 80

/**
 * next/image loader for the static export: Sanity's CDN does the resizing and format
 * negotiation that Next's own optimiser would do on a server.
 *
 * `src` arrives from resolveImage() with the crop, hotspot and aspect ratio already baked in
 * as rect/w/h. Each srcset entry rescales w AND h together, because rewriting w alone would
 * give every smaller entry the wrong aspect ratio.
 */
export default function sanityImageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.startsWith(SANITY_CDN)) return src

  const url = new URL(src)
  const baseWidth = Number(url.searchParams.get('w'))
  const baseHeight = Number(url.searchParams.get('h'))

  url.searchParams.set('w', String(width))
  if (baseWidth > 0 && baseHeight > 0) {
    url.searchParams.set('h', String(Math.round((width * baseHeight) / baseWidth)))
  }
  url.searchParams.set('q', String(quality ?? DEFAULT_QUALITY))
  url.searchParams.set('auto', 'format')
  return url.toString()
}
