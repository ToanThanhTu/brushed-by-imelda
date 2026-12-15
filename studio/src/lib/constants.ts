/**
 * Fixed document IDs for the one-of-a-kind documents. The website queries them by ID,
 * so these strings are part of the contract with web/src/modules/*.
 */
export const SINGLETON_IDS = {
  siteSettings: 'siteSettings',
  homePage: 'homePage',
  aboutPage: 'aboutPage',
  servicesPage: 'servicesPage',
  galleryPage: 'galleryPage',
  contactPage: 'contactPage',
} as const

export const SINGLETON_TYPES = new Set<string>(Object.values(SINGLETON_IDS))

export const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

/**
 * Portfolio filters. The website derives its filter labels from the generated union type,
 * so adding a value here makes the web typecheck fail until it has a label too.
 */
export const GALLERY_CATEGORIES: { title: string; value: string }[] = [
  { title: 'Bridal', value: 'bridal' },
  { title: 'Bridal party', value: 'bridalParty' },
  { title: 'Occasion', value: 'occasion' },
  { title: 'Mature makeup', value: 'mature' },
  { title: 'Hair', value: 'hair' },
]

export const SERVICE_TYPES: { title: string; value: string }[] = [
  { title: 'Makeup', value: 'makeup' },
  { title: 'Hair', value: 'hair' },
  { title: 'Hair & makeup', value: 'hairAndMakeup' },
]

/**
 * ACMA reserves 0491 570 006 to 0491 570 156 for fictitious use, so this placeholder can
 * never message a real person. Mirrored in web/src/modules/site/enums; keep them in step.
 */
export const PLACEHOLDER_WHATSAPP_NUMBER = '61491570006'

/** Smallest photo a slot accepts, in pixels. */
export interface PhotoSize {
  width: number
  height: number
}

/**
 * Smallest photo each slot accepts. Each is the largest size the website shows that slot at,
 * on 3x phone screens (up to 430px wide) and 2x tablet (834px) and desktop screens, rounded up
 * to the next 100px. Widths come from each component's `sizes` and shapes from ASPECT in
 * web/src/constants/aspects.ts: when either changes, recalculate the matching entry here.
 */
export const PHOTO_SIZES = {
  /** HomeHero main frame: 300px wide on phones, 444px on desktop, 4:5.2. */
  homeHero: { width: 900, height: 1200 },
  /** HomeHero small frame: 200px wide everywhere, 3:4. */
  homeHeroDetail: { width: 600, height: 800 },
  /** ArtistIntro: 280px on phones, 460px on desktop, 4:5. */
  homePortrait: { width: 1000, height: 1200 },
  /** StorySection: 280px on phones, 460px on desktop, 4:5.4. */
  aboutPortrait: { width: 1000, height: 1300 },
  /** OnLocationSection main frame: 82vw on tablets is its widest, 4:3.4. */
  locationMain: { width: 1400, height: 1200 },
  /** OnLocationSection small frame: 42vw on tablets is its widest, 3:4. */
  locationDetail: { width: 700, height: 1000 },
  /** SignatureServices card: 380px on desktop, 4:5. */
  serviceCard: { width: 800, height: 1000 },
  /**
   * Gallery tile (3:4, 280px) plus the full-screen view, which keeps the photo's own shape and
   * is 92vw wide on phones. Square, so upright and sideways photos are both accepted.
   */
  portfolio: { width: 1200, height: 1200 },
  /** Open Graph image, cropped to exactly 1200 x 630 by ogImageUrl(). */
  sharing: { width: 1200, height: 630 },
} as const satisfies Record<string, PhotoSize>

export const EMPHASIS_TIP =
  'Wrap a word in *asterisks* to show it in italics, for example: Made for your *moment*'
