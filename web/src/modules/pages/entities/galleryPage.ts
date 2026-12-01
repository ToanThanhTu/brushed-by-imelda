import { optionalText } from '@/lib/text'
import { GalleryItemEntity } from '@/modules/gallery'
import { SeoEntity } from '@/modules/site'

import type { GalleryPageModel } from '../models'
import { PageHeroEntity } from './pageHero'
import { SectionIntroEntity } from './sectionIntro'

export interface GalleryPageEntity {
  hero: PageHeroEntity
  items: GalleryItemEntity[]
  instagram: { intro: SectionIntroEntity | null; body: string | null }
  seo: SeoEntity
}

export const GalleryPageEntity = {
  fromJson(json: GalleryPageModel): GalleryPageEntity | null {
    const page = json.page
    if (!page) return null
    return {
      hero: PageHeroEntity.fromJson(page.hero, 'Portfolio'),
      items: GalleryItemEntity.fromJsonList(json.items),
      instagram: {
        intro: SectionIntroEntity.fromJson(page.instagramSection),
        body: optionalText(page.instagramSection?.body),
      },
      seo: SeoEntity.fromJson(page.seo),
    }
  },
}
