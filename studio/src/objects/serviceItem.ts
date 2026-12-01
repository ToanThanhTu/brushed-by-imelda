import { defineField, defineType } from 'sanity'

import { SERVICE_TYPES } from '../lib/constants'

export const serviceItem = defineType({
  name: 'serviceItem',
  title: 'Service',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'description', title: 'Short description', type: 'string' }),
    defineField({
      name: 'serviceType',
      title: 'Includes',
      type: 'string',
      options: { list: SERVICE_TYPES, layout: 'radio', direction: 'horizontal' },
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g. "90 min", "2 sessions", "per hour"',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'string',
      description: 'Written exactly as it should appear, e.g. "$280", "from $350", "+$25".',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: 'name', price: 'price', duration: 'duration' },
    prepare: ({ title, price, duration }) => ({
      title,
      subtitle: [price, duration].filter(Boolean).join('  ·  '),
    }),
  },
})
