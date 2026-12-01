import { MIN_IMAGE_LONG_EDGE, PLACEHOLDER_WHATSAPP_NUMBER } from './constants'

interface ImageLike {
  asset?: { _ref?: string }
}

/**
 * Rejects photos that are too small to display sharply. The pixel size is encoded in the
 * asset reference (image-<hash>-<width>x<height>-<format>), so no request is needed.
 */
export function validateImageSize(value: ImageLike | undefined): true | string {
  const ref = value?.asset?._ref
  if (!ref) return true

  const match = /-(\d+)x(\d+)-/.exec(ref)
  if (!match) return true

  const longEdge = Math.max(Number(match[1]), Number(match[2]))
  if (longEdge >= MIN_IMAGE_LONG_EDGE) return true

  return (
    `This photo is only ${longEdge}px on its longest side, so it would look blurry. ` +
    `Please upload the original, full size photo (at least ${MIN_IMAGE_LONG_EDGE}px). ` +
    'Screenshots and photos saved from Instagram are always too small.'
  )
}

/** Alt text is only required once a photo has actually been uploaded. */
export function validateAltText(alt: string | undefined, parent: unknown): true | string {
  const hasAsset = Boolean((parent as ImageLike | undefined)?.asset)
  if (hasAsset && !alt?.trim()) {
    return 'Please describe the photo. It is read aloud to blind visitors and helps Google find it.'
  }
  return true
}

export function warnPlaceholderNumber(value: string | undefined): true | string {
  return value === PLACEHOLDER_WHATSAPP_NUMBER
    ? 'This is a placeholder number. Replace it with your real WhatsApp number before the site goes live.'
    : true
}
