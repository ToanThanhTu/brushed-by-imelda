import { UserIcon } from '@sanity/icons/User'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { PHOTO_SIZES } from '../lib/constants'
import { introFields, photoField, pointsField } from '../lib/fields'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  icon: UserIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({ name: 'hero', title: '1. Opening', type: 'pageHero', group: 'content' }),
    defineField({
      name: 'storySection',
      title: '2. Your story',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({
          name: 'body',
          title: 'Your story',
          type: 'text',
          rows: 10,
          description: 'Leave an empty line between paragraphs.',
        }),
        photoField({ name: 'portrait', title: 'Your portrait', size: PHOTO_SIZES.aboutPortrait }),
      ],
    }),
    defineField({
      name: 'philosophySection',
      title: '3. What you believe',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({
          name: 'values',
          title: 'Values',
          type: 'array',
          of: [defineArrayMember({ type: 'textItem' })],
          validation: (rule) => rule.max(3).warning('Three values fit the layout best.'),
        }),
      ],
    }),
    defineField({
      name: 'onLocationSection',
      title: '4. Where you work',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({ name: 'body', title: 'Text', type: 'text', rows: 4 }),
        pointsField('points', 'Kit & hygiene promises'),
        photoField({ name: 'image', title: 'Main photo', size: PHOTO_SIZES.locationMain }),
        photoField({
          name: 'detailImage',
          title: 'Small detail photo',
          size: PHOTO_SIZES.locationDetail,
        }),
      ],
    }),
    defineField({
      name: 'credentialsSection',
      title: '5. Training & credentials',
      type: 'object',
      group: 'content',
      description: 'The section hides itself when there are no credentials.',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({
          name: 'items',
          title: 'Credentials',
          type: 'array',
          of: [defineArrayMember({ type: 'credentialItem' })],
        }),
      ],
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
})
