import { optionalText } from '@/lib/text'
import { ServiceCategoryEntity } from '@/modules/services'
import { SeoEntity } from '@/modules/site'

import type { ServicesPageModel } from '../models'
import { PageHeroEntity } from './pageHero'
import { SectionIntroEntity } from './sectionIntro'
import { TextItemEntity } from './textItem'

export interface ExtraChargeEntity {
  key: string
  name: string
  price: string
}

export interface ServicesPageEntity {
  hero: PageHeroEntity
  /** Only categories that actually list a service. */
  categories: ServiceCategoryEntity[]
  extras: ExtraChargeEntity[]
  policies: { intro: SectionIntroEntity | null; items: TextItemEntity[] }
  seo: SeoEntity
}

export const ServicesPageEntity = {
  fromJson(json: ServicesPageModel): ServicesPageEntity | null {
    const page = json.page
    if (!page) return null
    return {
      hero: PageHeroEntity.fromJson(page.hero, 'Services & *pricing*'),
      categories: json.categories
        .map(ServiceCategoryEntity.fromJson)
        .filter((category) => category.items.length > 0),
      extras: (page.extras ?? []).flatMap((extra) => {
        const name = optionalText(extra.name)
        const price = optionalText(extra.price)
        return name && price ? [{ key: extra._key, name, price }] : []
      }),
      policies: {
        intro: SectionIntroEntity.fromJson(page.policiesSection),
        items: TextItemEntity.fromJsonList(page.policiesSection?.policies),
      },
      seo: SeoEntity.fromJson(page.seo),
    }
  },
}
