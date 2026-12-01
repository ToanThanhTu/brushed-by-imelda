import type { SchemaTypeDefinition } from 'sanity'

import { aboutPage } from './documents/aboutPage'
import { contactPage } from './documents/contactPage'
import { galleryImage } from './documents/galleryImage'
import { galleryPage } from './documents/galleryPage'
import { homePage } from './documents/homePage'
import { serviceCategory } from './documents/serviceCategory'
import { servicesPage } from './documents/servicesPage'
import { siteSettings } from './documents/siteSettings'
import { testimonial } from './documents/testimonial'
import { credentialItem } from './objects/credentialItem'
import { faqItem } from './objects/faqItem'
import { labelValue } from './objects/labelValue'
import { pageHero } from './objects/pageHero'
import { priceLine } from './objects/priceLine'
import { sectionIntro } from './objects/sectionIntro'
import { seo } from './objects/seo'
import { serviceItem } from './objects/serviceItem'
import { siteImage } from './objects/siteImage'
import { textItem } from './objects/textItem'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  siteSettings,
  homePage,
  aboutPage,
  servicesPage,
  galleryPage,
  contactPage,
  serviceCategory,
  galleryImage,
  testimonial,
  // Objects
  siteImage,
  seo,
  pageHero,
  sectionIntro,
  textItem,
  serviceItem,
  priceLine,
  labelValue,
  faqItem,
  credentialItem,
]
