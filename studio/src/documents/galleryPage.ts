import { ImagesIcon } from '@sanity/icons/Images'
import { defineField, defineType } from 'sanity'

import { introFields } from '../lib/fields'

export const galleryPage = defineType({
  name: 'galleryPage',
  title: 'Portfolio page',
  type: 'document',
  icon: ImagesIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: '1. Opening',
      type: 'pageHero',
      group: 'content',
      description: 'The photos themselves are managed in "Portfolio photos".',
    }),
    defineField({
      name: 'instagramSection',
      title: '2. Instagram',
      type: 'object',
      group: 'content',
      description: 'Hidden automatically when Instagram is switched off in Site settings.',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({ name: 'body', title: 'Text', type: 'text', rows: 3 }),
      ],
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Portfolio page' }) },
})
