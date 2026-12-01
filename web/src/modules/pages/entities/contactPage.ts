import { optionalText } from '@/lib/text'
import { SeoEntity } from '@/modules/site'

import type { ContactPageModel } from '../models'
import { PageHeroEntity } from './pageHero'
import { SectionIntroEntity } from './sectionIntro'
import { TextItemEntity } from './textItem'

export interface FaqEntity {
  key: string
  question: string
  answer: string
}

export interface ContactPageEntity {
  hero: PageHeroEntity
  formNote: string | null
  /** Category names offered as choices in the enquiry form. */
  serviceOptions: string[]
  booking: { intro: SectionIntroEntity | null; steps: TextItemEntity[] }
  faq: { intro: SectionIntroEntity | null; items: FaqEntity[] }
  seo: SeoEntity
}

export const ContactPageEntity = {
  fromJson(json: ContactPageModel): ContactPageEntity | null {
    const page = json.page
    if (!page) return null
    return {
      hero: PageHeroEntity.fromJson(page.hero, "Let's talk about your *date*"),
      formNote: optionalText(page.formNote),
      serviceOptions: json.categories.flatMap((category) => optionalText(category.title) ?? []),
      booking: {
        intro: SectionIntroEntity.fromJson(page.bookingSection),
        steps: TextItemEntity.fromJsonList(page.bookingSection?.steps),
      },
      faq: {
        intro: SectionIntroEntity.fromJson(page.faqSection),
        items: (page.faqSection?.items ?? []).flatMap((item) => {
          const question = optionalText(item.question)
          const answer = optionalText(item.answer)
          return question && answer ? [{ key: item._key, question, answer }] : []
        }),
      },
      seo: SeoEntity.fromJson(page.seo),
    }
  },
}
