import { text } from '@/lib/text'
import { ImageEntity } from '@/modules/media'

import { GALLERY_CATEGORY_LABELS, type GalleryCategory } from '../enums'
import type { GalleryItemModel } from '../models'

export interface GalleryItemEntity {
  id: string
  title: string
  category: GalleryCategory
  categoryLabel: string
  image: ImageEntity
}

export const GalleryItemEntity = {
  /** Null when the photo or its category is missing, so it never renders as a gap. */
  fromJson(json: GalleryItemModel): GalleryItemEntity | null {
    const image = ImageEntity.fromJson(json.image)
    const category = json.category ?? null
    if (!image || !category) return null
    return {
      id: json._id,
      title: text(json.title),
      category,
      categoryLabel: GALLERY_CATEGORY_LABELS[category],
      image,
    }
  },

  fromJsonList(json: GalleryItemModel[]): GalleryItemEntity[] {
    return json.flatMap((item) => GalleryItemEntity.fromJson(item) ?? [])
  },
}
