import { PLACEHOLDER_WHATSAPP_NUMBER, type PhotoSize } from './constants'

interface ImageLike {
  asset?: { _ref?: string }
}

/** The size rule in plain words, shared by the upload guide and the error message. */
export function describePhotoSize(size: PhotoSize): string {
  return `at least ${size.width}px wide and ${size.height}px tall`
}

/**
 * Rejects photos too small to display sharply in their slot. The pixel size is encoded in the
 * asset reference (image-<hash>-<width>x<height>-<format>), so no request is needed.
 */
export function validateImageSize(value: ImageLike | undefined, size: PhotoSize): true | string {
  const ref = value?.asset?._ref
  if (!ref) return true

  const match = /-(\d+)x(\d+)-/.exec(ref)
  if (!match) return true

  const width = Number(match[1])
  const height = Number(match[2])
  if (width >= size.width && height >= size.height) return true

  return (
    `This photo is only ${width} x ${height}px, so it would look blurry here. ` +
    `This spot needs ${describePhotoSize(size)}. Please upload the original, full size photo: ` +
    'screenshots and photos saved from Instagram are always too small.'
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
