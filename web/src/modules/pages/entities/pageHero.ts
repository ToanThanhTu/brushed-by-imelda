import { optionalText } from '@/lib/text'

import type { PageHeroModel } from '../models'

export interface PageHeroEntity {
  eyebrow: string | null
  title: string
  lead: string | null
}

export const PageHeroEntity = {
  /** Falls back to the page's name, so an empty CMS field never leaves a page without an h1. */
  fromJson(json: PageHeroModel | null | undefined, fallbackTitle: string): PageHeroEntity {
    return {
      eyebrow: optionalText(json?.eyebrow),
      title: optionalText(json?.title) ?? fallbackTitle,
      lead: optionalText(json?.lead),
    }
  },
}
