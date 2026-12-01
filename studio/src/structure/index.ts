import { CogIcon } from '@sanity/icons/Cog'
import { CommentIcon } from '@sanity/icons/Comment'
import { DocumentsIcon } from '@sanity/icons/Documents'
import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { HomeIcon } from '@sanity/icons/Home'
import { ImagesIcon } from '@sanity/icons/Images'
import { TagIcon } from '@sanity/icons/Tag'
import { UserIcon } from '@sanity/icons/User'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import type { ComponentType } from 'react'
import type { ListItemBuilder, StructureBuilder, StructureResolver } from 'sanity/structure'

import { SINGLETON_IDS } from '../lib/constants'

type SingletonId = (typeof SINGLETON_IDS)[keyof typeof SINGLETON_IDS]

/** Opens the one fixed document of a type directly, instead of a list of one. */
function singleton(
  S: StructureBuilder,
  id: SingletonId,
  title: string,
  icon: ComponentType,
): ListItemBuilder {
  return S.listItem()
    .id(id)
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(id).documentId(id).title(title))
}

/** The desk mirrors the website: settings, then pages, then the content that fills them. */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Website')
    .items([
      singleton(S, SINGLETON_IDS.siteSettings, 'Site settings', CogIcon),
      S.divider(),
      S.listItem()
        .id('pages')
        .title('Pages')
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title('Pages')
            .items([
              singleton(S, SINGLETON_IDS.homePage, 'Home', HomeIcon),
              singleton(S, SINGLETON_IDS.aboutPage, 'About', UserIcon),
              singleton(S, SINGLETON_IDS.servicesPage, 'Services', TagIcon),
              singleton(S, SINGLETON_IDS.galleryPage, 'Portfolio', ImagesIcon),
              singleton(S, SINGLETON_IDS.contactPage, 'Contact', EnvelopeIcon),
            ]),
        ),
      S.divider(),
      orderableDocumentListDeskItem({
        type: 'galleryImage',
        title: 'Portfolio photos',
        icon: ImagesIcon,
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: 'serviceCategory',
        title: 'Services & prices',
        icon: TagIcon,
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: 'testimonial',
        title: 'Kind words',
        icon: CommentIcon,
        S,
        context,
      }),
    ])
