import { TagIcon } from '@sanity/icons/Tag'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { introFields } from '../lib/fields'

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services page',
  type: 'document',
  icon: TagIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({ name: 'hero', title: '1. Opening', type: 'pageHero', group: 'content' }),
    defineField({
      name: 'extras',
      title: '2. Extra charges',
      type: 'array',
      group: 'content',
      description:
        'Shown under the price list as "Also good to know". The services themselves are edited in "Services & prices".',
      of: [defineArrayMember({ type: 'priceLine' })],
    }),
    defineField({
      name: 'policiesSection',
      title: '3. Booking policies',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({
          name: 'policies',
          title: 'Policies',
          type: 'array',
          of: [defineArrayMember({ type: 'textItem' })],
        }),
      ],
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Services page' }) },
})
