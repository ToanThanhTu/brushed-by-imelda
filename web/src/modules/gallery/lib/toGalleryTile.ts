import 'server-only'

import { resolveImage } from '@/modules/media'

import type { GalleryItemEntity } from '../entities/galleryItem'
import type { GalleryTile } from '../entities/galleryTile'

export function toGalleryTile(item: GalleryItemEntity, tileAspect: number): GalleryTile | null {
  const tile = resolveImage(item.image, tileAspect)
  const full = resolveImage(item.image)
  if (!tile || !full) return null
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    categoryLabel: item.categoryLabel,
    tile,
    full,
  }
}
