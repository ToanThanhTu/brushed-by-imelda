import { HomeIcon } from '@sanity/icons/Home'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { EMPHASIS_TIP, PHOTO_SIZES } from '../lib/constants'
import { eyebrowField, headingField, introFields, photoField, pointsField } from '../lib/fields'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: '1. Opening',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        eyebrowField(),
        headingField('title', 'Main heading'),
        defineField({ name: 'lead', title: 'Introduction', type: 'text', rows: 3 }),
        photoField({
          name: 'image',
          title: 'Main photo',
          size: PHOTO_SIZES.homeHero,
          purpose: 'An upright (portrait) photo. This is the first thing every visitor sees.',
        }),
        photoField({
          name: 'detailImage',
          title: 'Small detail photo',
          size: PHOTO_SIZES.homeHeroDetail,
          purpose: 'A close-up shown in the small frame, e.g. lips, eyes or a hair detail.',
        }),
      ],
    }),
    defineField({
      name: 'statement',
      title: '2. Statement',
      type: 'text',
      rows: 3,
      group: 'content',
      description: `A single sentence about your approach. ${EMPHASIS_TIP}`,
    }),
    defineField({
      name: 'servicesSection',
      title: '3. Services',
      type: 'sectionIntro',
      group: 'content',
      description:
        'The cards come from "Services & prices" (any service with "Show on home page" on).',
      options: { collapsible: true },
    }),
    defineField({
      name: 'experienceSection',
      title: '4. The experience',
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
          validation: (rule) => rule.max(4).warning('Four steps fit the layout best.'),
        }),
      ],
    }),
    defineField({
      name: 'inclusiveSection',
      title: '5. Every age, every skin tone',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({ name: 'body', title: 'Text', type: 'text', rows: 4 }),
        pointsField('points', 'Points'),
      ],
    }),
    defineField({
      name: 'artistSection',
      title: '6. Meet the artist',
      type: 'object',
      group: 'content',
      options: { collapsible: true },
      fields: [
        ...introFields(),
        defineField({ name: 'body', title: 'Text', type: 'text', rows: 4 }),
        photoField({ name: 'portrait', title: 'Your portrait', size: PHOTO_SIZES.homePortrait }),
      ],
    }),
    defineField({
      name: 'recentWorkSection',
      title: '7. Recent work',
      type: 'sectionIntro',
      group: 'content',
      description:
        'The photos come from "Portfolio photos" (any photo with "Feature on home page" on).',
      options: { collapsible: true },
    }),
    defineField({
      name: 'testimonialsSection',
      title: '8. Kind words',
      type: 'sectionIntro',
      group: 'content',
      description:
        'The quotes come from "Kind words". The section hides itself when there are none.',
      options: { collapsible: true },
    }),
    defineField({ name: 'seo', title: 'Search & sharing', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
})
