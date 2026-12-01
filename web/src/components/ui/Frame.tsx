import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'
import type { ResolvedImage } from '@/modules/media'

import { SanityImage } from '../media/SanityImage'

export type FrameShape = 'arch' | 'oval' | 'rect'

const SHAPES: Record<FrameShape, string> = {
  arch: 'shape-arch',
  oval: 'shape-oval',
  rect: 'shape-rect',
}

interface FrameProps {
  /** Width / height. Shared with the crop, so the box and the photo always match. */
  aspect: number
  /** Arch = vanity mirror, oval = compact mirror. */
  shape?: FrameShape
  /** Fill shown until a photo is uploaded, so an empty slot still looks intentional. */
  tone: string
  image?: ResolvedImage | null
  sizes: string
  /** Only for the largest photo above the fold (the LCP image). */
  priority?: boolean
  className?: string
  children?: ReactNode
}

/** A photo in one of the site's mirror shapes. Safe in both Server and Client Components. */
export function Frame({
  aspect,
  shape = 'arch',
  tone,
  image,
  sizes,
  priority,
  className,
  children,
}: FrameProps) {
  return (
    <div
      className={cn('relative overflow-hidden', SHAPES[shape], className)}
      style={{ aspectRatio: aspect, backgroundColor: tone }}
    >
      {image && (
        <SanityImage
          image={image}
          sizes={sizes}
          fill
          priority={priority}
          className="object-cover"
        />
      )}
      {children}
    </div>
  )
}
