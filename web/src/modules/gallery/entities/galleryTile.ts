import type { ResolvedImage } from '@/modules/media'

import type { GalleryCategory, GalleryFilterValue } from '../enums'

/** A portfolio photo prepared on the server for the interactive gallery (a Client Component). */
export interface GalleryTile {
  id: string
  title: string
  category: GalleryCategory
  categoryLabel: string
  /** Cropped to the grid's shape around Imelda's focal point. */
  tile: ResolvedImage
  /** Her own crop, uncropped by the grid, for the enlarged view. */
  full: ResolvedImage
}

export interface GalleryFilterOption {
  value: GalleryFilterValue
  label: string
}
