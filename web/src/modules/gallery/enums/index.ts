import type { GalleryImage } from '@/sanity/types.gen'

export type GalleryCategory = NonNullable<GalleryImage['category']>

/** Typed against the generated union, so a new Studio category fails the typecheck until labelled. */
export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, string> = {
  bridal: 'Bridal',
  bridalParty: 'Bridal party',
  occasion: 'Occasion',
  mature: 'Mature makeup',
  hair: 'Hair',
}

export const GALLERY_FILTER_ALL = 'all'
export type GalleryFilterValue = GalleryCategory | typeof GALLERY_FILTER_ALL
