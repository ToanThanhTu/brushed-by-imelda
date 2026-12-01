import { optionalText } from '@/lib/text'
import { ImageEntity } from '@/modules/media'

import type { SeoModel } from '../models'

export interface SeoEntity {
  title: string | null
  description: string | null
  image: ImageEntity | null
}

export const SeoEntity = {
  fromJson(json: SeoModel | null | undefined): SeoEntity {
    return {
      title: optionalText(json?.title),
      description: optionalText(json?.description),
      image: ImageEntity.fromJson(json?.image),
    }
  },
}
