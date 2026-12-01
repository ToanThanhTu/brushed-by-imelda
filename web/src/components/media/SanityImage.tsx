import Image from 'next/image'

import type { ResolvedImage } from '@/modules/media'

interface SanityImageProps {
  image: ResolvedImage
  /** Required on purpose: without it next/image assumes 100vw and phones download desktop files. */
  sizes: string
  /** Fill the positioned parent (frames) instead of using the photo's own dimensions. */
  fill?: boolean
  /** The LCP image only: loads eagerly at high priority. Never more than one or two per page. */
  priority?: boolean
  /** Load immediately at normal priority, e.g. inside a dialog that is already open. */
  eager?: boolean
  className?: string
}

/**
 * The only component that renders a CMS photo. URLs come from resolveImage() and the custom
 * loader rescales them per srcset width on Sanity's CDN, with a blur-up while loading.
 */
export function SanityImage({ image, sizes, fill, priority, eager, className }: SanityImageProps) {
  const loading = priority || eager ? 'eager' : 'lazy'
  const shared = {
    src: image.src,
    sizes,
    className,
    loading,
    ...(priority ? { fetchPriority: 'high' as const } : {}),
    ...(image.lqip ? { placeholder: 'blur' as const, blurDataURL: image.lqip } : {}),
  } as const

  return fill ? (
    <Image {...shared} alt={image.alt} fill />
  ) : (
    <Image {...shared} alt={image.alt} width={image.width} height={image.height} />
  )
}
