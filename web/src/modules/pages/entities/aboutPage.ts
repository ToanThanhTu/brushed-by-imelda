import { nonEmpty, optionalText } from '@/lib/text'
import { ImageEntity } from '@/modules/media'
import { SeoEntity } from '@/modules/site'

import type { AboutPageModel } from '../models'
import { PageHeroEntity } from './pageHero'
import { SectionIntroEntity } from './sectionIntro'
import { TextItemEntity } from './textItem'

export interface CredentialEntity {
  key: string
  title: string
  detail: string | null
}

export interface AboutPageEntity {
  hero: PageHeroEntity
  story: { intro: SectionIntroEntity | null; body: string | null; portrait: ImageEntity | null }
  philosophy: { intro: SectionIntroEntity | null; values: TextItemEntity[] }
  onLocation: {
    intro: SectionIntroEntity | null
    body: string | null
    points: string[]
    image: ImageEntity | null
    detailImage: ImageEntity | null
  }
  credentials: { intro: SectionIntroEntity | null; items: CredentialEntity[] }
  seo: SeoEntity
}

export const AboutPageEntity = {
  fromJson(json: AboutPageModel): AboutPageEntity | null {
    const page = json.page
    if (!page) return null
    return {
      hero: PageHeroEntity.fromJson(page.hero, 'About'),
      story: {
        intro: SectionIntroEntity.fromJson(page.storySection),
        body: optionalText(page.storySection?.body),
        portrait: ImageEntity.fromJson(page.storySection?.portrait),
      },
      philosophy: {
        intro: SectionIntroEntity.fromJson(page.philosophySection),
        values: TextItemEntity.fromJsonList(page.philosophySection?.values),
      },
      onLocation: {
        intro: SectionIntroEntity.fromJson(page.onLocationSection),
        body: optionalText(page.onLocationSection?.body),
        points: nonEmpty(page.onLocationSection?.points),
        image: ImageEntity.fromJson(page.onLocationSection?.image),
        detailImage: ImageEntity.fromJson(page.onLocationSection?.detailImage),
      },
      credentials: {
        intro: SectionIntroEntity.fromJson(page.credentialsSection),
        items: (page.credentialsSection?.items ?? []).flatMap((item) => {
          const title = optionalText(item.title)
          return title ? [{ key: item._key, title, detail: optionalText(item.detail) }] : []
        }),
      },
      seo: SeoEntity.fromJson(page.seo),
    }
  },
}
