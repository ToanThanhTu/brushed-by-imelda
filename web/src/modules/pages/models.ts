export type {
  AboutPageQueryResult as AboutPageModel,
  ContactPageQueryResult as ContactPageModel,
  GalleryPageQueryResult as GalleryPageModel,
  HomePageQueryResult as HomePageModel,
  ServicesPageQueryResult as ServicesPageModel,
} from '@/sanity/types.gen'

/**
 * Minimal input contracts for the pieces every page reuses. Each page's generated result type
 * is checked against these structurally wherever it is passed to a fromJson below.
 */
export interface SectionIntroModel {
  eyebrow?: string | null
  heading?: string | null
}

export interface PageHeroModel {
  eyebrow?: string | null
  title?: string | null
  lead?: string | null
}

export interface TextItemModel {
  _key: string
  title?: string | null
  text?: string | null
}
