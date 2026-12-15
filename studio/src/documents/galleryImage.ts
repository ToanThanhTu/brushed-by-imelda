import { ImagesIcon } from '@sanity/icons/Images'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

import { GALLERY_CATEGORIES, PHOTO_SIZES, SERVICE_TYPES } from '../lib/constants'
import { photoField } from '../lib/fields'

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Portfolio photo',
  type: 'document',
  icon: ImagesIcon,
  orderings: [orderRankOrdering],
  fields: [
    photoField({
      name: 'image',
      title: 'Photo',
      size: PHOTO_SIZES.portfolio,
      purpose: 'Any shape works: the full photo is shown when a visitor taps it.',
      required: true,
    }),
    defineField({
      name: 'title',
      title: 'Caption',
      type: 'string',
      description: 'A short caption shown under the photo, e.g. "Garden wedding glow".',
      validation: (rule) => rule.required().max(48).warning('Short captions read best.'),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Which portfolio filter this photo appears under.',
      options: { list: GALLERY_CATEGORIES, layout: 'radio' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'serviceType',
      title: 'Work shown',
      type: 'string',
      options: { list: SERVICE_TYPES, layout: 'radio', direction: 'horizontal' },
    }),
    defineField({
      name: 'featured',
      title: 'Feature on home page',
      type: 'boolean',
      initialValue: false,
      description: 'The first four featured photos appear on the home page.',
    }),
    orderRankField({ type: 'galleryImage', newItemPosition: 'before' }),
  ],
  preview: {
    select: { title: 'title', category: 'category', featured: 'featured', media: 'image' },
    prepare: ({ title, category, featured, media }) => {
      const label = GALLERY_CATEGORIES.find((c) => c.value === category)?.title ?? 'No category'
      return { title, subtitle: featured ? `${label}  ·  On home page` : label, media }
    },
  },
})
