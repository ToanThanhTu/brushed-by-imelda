import 'server-only'

import { sanityFetch } from '@/sanity/fetch'

import { AboutPageEntity } from './entities/aboutPage'
import { ContactPageEntity } from './entities/contactPage'
import { GalleryPageEntity } from './entities/galleryPage'
import { HomePageEntity } from './entities/homePage'
import { ServicesPageEntity } from './entities/servicesPage'
import type {
  AboutPageModel,
  ContactPageModel,
  GalleryPageModel,
  HomePageModel,
  ServicesPageModel,
} from './models'
import {
  aboutPageQuery,
  contactPageQuery,
  galleryPageQuery,
  homePageQuery,
  servicesPageQuery,
} from './queries'

function required<T>(entity: T | null, name: string): T {
  if (!entity) {
    throw new Error(
      `The ${name} is missing from Sanity. Run \`pnpm seed\` once to create the starting content.`,
    )
  }
  return entity
}

export async function getHomePage(): Promise<HomePageEntity> {
  return required(
    HomePageEntity.fromJson(await sanityFetch<HomePageModel>(homePageQuery)),
    'Home page',
  )
}

export async function getAboutPage(): Promise<AboutPageEntity> {
  return required(
    AboutPageEntity.fromJson(await sanityFetch<AboutPageModel>(aboutPageQuery)),
    'About page',
  )
}

export async function getServicesPage(): Promise<ServicesPageEntity> {
  return required(
    ServicesPageEntity.fromJson(await sanityFetch<ServicesPageModel>(servicesPageQuery)),
    'Services page',
  )
}

export async function getGalleryPage(): Promise<GalleryPageEntity> {
  return required(
    GalleryPageEntity.fromJson(await sanityFetch<GalleryPageModel>(galleryPageQuery)),
    'Portfolio page',
  )
}

export async function getContactPage(): Promise<ContactPageEntity> {
  return required(
    ContactPageEntity.fromJson(await sanityFetch<ContactPageModel>(contactPageQuery)),
    'Contact page',
  )
}
