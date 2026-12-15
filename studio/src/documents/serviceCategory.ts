import { TagIcon } from '@sanity/icons/Tag'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { PHOTO_SIZES } from '../lib/constants'
import { photoField } from '../lib/fields'

export const serviceCategory = defineType({
  name: 'serviceCategory',
  title: 'Service category',
  type: 'document',
  icon: TagIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'title',
      title: 'Category name',
      type: 'string',
      description: 'e.g. "Bridal", "Mature makeup"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'key',
      title: 'Link name',
      type: 'slug',
      description: 'Used in the page link, e.g. /services#bridal. Click "Generate".',
      options: { source: 'title', maxLength: 32 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'intro', title: 'Introduction', type: 'text', rows: 3 }),
    defineField({
      name: 'items',
      title: 'Services & prices',
      type: 'array',
      of: [defineArrayMember({ type: 'serviceItem' })],
      validation: (rule) => rule.min(1).error('Add at least one service.'),
    }),
    defineField({
      name: 'hidden',
      title: 'Hide from the website',
      type: 'boolean',
      initialValue: false,
      description: 'Keep the category and its prices here, but stop showing it on the website.',
    }),
    defineField({
      name: 'showOnHome',
      title: 'Show on home page',
      type: 'boolean',
      initialValue: false,
      description: 'Shows a card for this category on the home page. Three cards fit best.',
    }),
    defineField({
      name: 'summary',
      title: 'Home page card text',
      type: 'text',
      rows: 3,
      hidden: ({ parent }) => !parent?.showOnHome,
    }),
    defineField({
      name: 'startingPrice',
      title: 'Home page card price',
      type: 'string',
      description: 'e.g. "from $350"',
      hidden: ({ parent }) => !parent?.showOnHome,
    }),
    {
      ...photoField({
        name: 'image',
        title: 'Home page card photo',
        size: PHOTO_SIZES.serviceCard,
      }),
      hidden: ({ parent }: { parent?: { showOnHome?: boolean } }) => !parent?.showOnHome,
    },
    orderRankField({ type: 'serviceCategory' }),
  ],
  preview: {
    select: { title: 'title', hidden: 'hidden', count: 'items.length', media: 'image' },
    prepare: ({ title, hidden, count, media }) => ({
      title,
      subtitle: hidden ? 'Hidden from the website' : `${count ?? 0} services`,
      media,
    }),
  },
})
