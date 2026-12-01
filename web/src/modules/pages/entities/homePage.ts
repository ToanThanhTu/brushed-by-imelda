import { nonEmpty, optionalText } from '@/lib/text'
import { GalleryItemEntity } from '@/modules/gallery'
import { ImageEntity } from '@/modules/media'
import { ServiceCategoryEntity } from '@/modules/services'
import { SeoEntity } from '@/modules/site'
import { TestimonialEntity } from '@/modules/testimonials'

import type { HomePageModel } from '../models'
import { SectionIntroEntity } from './sectionIntro'
import { TextItemEntity } from './textItem'

export interface HomePageEntity {
  hero: {
    eyebrow: string | null
    title: string
    lead: string | null
    image: ImageEntity | null
    detailImage: ImageEntity | null
  }
  statement: string | null
  servicesSection: SectionIntroEntity | null
  services: ServiceCategoryEntity[]
  experience: { intro: SectionIntroEntity | null; steps: TextItemEntity[] }
  inclusive: { intro: SectionIntroEntity | null; body: string | null; points: string[] }
  artist: { intro: SectionIntroEntity | null; body: string | null; portrait: ImageEntity | null }
  recentWorkSection: SectionIntroEntity | null
  featuredWork: GalleryItemEntity[]
  testimonialsSection: SectionIntroEntity | null
  testimonials: TestimonialEntity[]
  seo: SeoEntity
}

export const HomePageEntity = {
  /** Null when the home page document has not been created yet. */
  fromJson(json: HomePageModel): HomePageEntity | null {
    const page = json.page
    if (!page) return null
    return {
      hero: {
        eyebrow: optionalText(page.hero?.eyebrow),
        title: optionalText(page.hero?.title) ?? 'Beauty that still looks like *you*.',
        lead: optionalText(page.hero?.lead),
        image: ImageEntity.fromJson(page.hero?.image),
        detailImage: ImageEntity.fromJson(page.hero?.detailImage),
      },
      statement: optionalText(page.statement),
      servicesSection: SectionIntroEntity.fromJson(page.servicesSection),
      services: json.services.map(ServiceCategoryEntity.fromJson),
      experience: {
        intro: SectionIntroEntity.fromJson(page.experienceSection),
        steps: TextItemEntity.fromJsonList(page.experienceSection?.steps),
      },
      inclusive: {
        intro: SectionIntroEntity.fromJson(page.inclusiveSection),
        body: optionalText(page.inclusiveSection?.body),
        points: nonEmpty(page.inclusiveSection?.points),
      },
      artist: {
        intro: SectionIntroEntity.fromJson(page.artistSection),
        body: optionalText(page.artistSection?.body),
        portrait: ImageEntity.fromJson(page.artistSection?.portrait),
      },
      recentWorkSection: SectionIntroEntity.fromJson(page.recentWorkSection),
      featuredWork: GalleryItemEntity.fromJsonList(json.featuredWork),
      testimonialsSection: SectionIntroEntity.fromJson(page.testimonialsSection),
      testimonials: TestimonialEntity.fromJsonList(json.testimonials),
      seo: SeoEntity.fromJson(page.seo),
    }
  },
}
