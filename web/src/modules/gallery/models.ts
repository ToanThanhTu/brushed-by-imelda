import type { GalleryPageQueryResult } from '@/sanity/types.gen'

/** Every page projects photos with galleryImageFragment, so they share this shape. */
export type GalleryItemModel = GalleryPageQueryResult['items'][number]
