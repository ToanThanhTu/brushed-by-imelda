import { useState } from 'react'

// Enums are the client-safe part of a module; the barrel pulls in server-only code.
import { GALLERY_FILTER_ALL, type GalleryFilterValue } from '@/modules/gallery/enums'

interface GalleryFilterState<T> {
  filter: GalleryFilterValue
  setFilter: (value: GalleryFilterValue) => void
  visible: T[]
}

export function useGalleryFilter<T extends { category: string }>(
  items: T[],
): GalleryFilterState<T> {
  const [filter, setFilter] = useState<GalleryFilterValue>(GALLERY_FILTER_ALL)
  const visible =
    filter === GALLERY_FILTER_ALL ? items : items.filter((item) => item.category === filter)
  return { filter, setFilter, visible }
}
