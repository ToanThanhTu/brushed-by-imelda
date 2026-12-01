import { defineField, defineType } from 'sanity'

import { eyebrowField, headingField } from '../lib/fields'

export const pageHero = defineType({
  name: 'pageHero',
  title: 'Page opening',
  type: 'object',
  fields: [
    eyebrowField(),
    headingField('title', 'Page heading'),
    defineField({
      name: 'lead',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(240).warning('A short introduction reads best.'),
    }),
  ],
})
