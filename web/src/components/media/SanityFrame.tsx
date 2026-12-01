import 'server-only'

import { type ImageEntity, resolveImage } from '@/modules/media'

import { Frame, type FrameShape } from '../ui/Frame'

interface SanityFrameProps {
  image: ImageEntity | null
  aspect: number
  shape?: FrameShape
  tone: string
  sizes: string
  priority?: boolean
  className?: string
}

/** Server-side convenience: crops a CMS photo to the frame's aspect and renders the frame. */
export function SanityFrame({ image, aspect, ...frame }: SanityFrameProps) {
  return <Frame aspect={aspect} image={resolveImage(image, aspect)} {...frame} />
}
