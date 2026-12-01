import { GALLERY_CATEGORY_LABELS, GALLERY_FILTER_ALL, type GalleryCategory } from '../enums'
import type { GalleryFilterOption } from '../entities/galleryTile'

/**
 * "All" plus only the categories that have photos, so no filter ever leads to an empty grid.
 * Ordered as the labels are declared, not by photo count, so the filters never shuffle around.
 */
export function galleryFilters(items: { category: GalleryCategory }[]): GalleryFilterOption[] {
  const present = new Set(items.map((item) => item.category))
  const categories = (Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategory[]).filter(
    (category) => present.has(category),
  )
  return [
    { value: GALLERY_FILTER_ALL, label: 'All' },
    ...categories.map((category) => ({
      value: category,
      label: GALLERY_CATEGORY_LABELS[category],
    })),
  ]
}
