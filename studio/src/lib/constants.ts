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

/** Smallest acceptable long edge, in pixels. Below this a photo cannot be shown sharply. */
export const MIN_IMAGE_LONG_EDGE = 1600

export const EMPHASIS_TIP =
  'Wrap a word in *asterisks* to show it in italics, for example: Made for your *moment*'
