import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { introFields } from '../lib/fields'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({ name: 'hero', title: '1. Opening', type: 'pageHero', group: 'content' }),
    defineField({
      name: 'formNote',
      title: '2. Note under the enquiry form',
      type: 'string',
      group: 'content',
      description: 'A short line next to the send button, e.g. how weddings are confirmed.',
    }),
    defineField({
      name: 'bookingSection',
      title: '3. How booking works',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({
          name: 'steps',
          title: 'Steps',
          type: 'array',
          of: [defineArrayMember({ type: 'textItem' })],
          validation: (rule) => rule.max(3).warning('Three steps fit the layout best.'),
        }),
      ],
    }),
    defineField({
      name: 'faqSection',
      title: '4. Questions',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({
          name: 'items',
          title: 'Questions & answers',
          type: 'array',
          of: [defineArrayMember({ type: 'faqItem' })],
        }),
      ],
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Contact page' }) },
})
