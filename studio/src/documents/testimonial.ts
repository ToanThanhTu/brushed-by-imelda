import { CommentIcon } from '@sanity/icons/Comment'
import { orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

import { newestFirstRankField } from '../lib/fields'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Kind words',
  type: 'document',
  icon: CommentIcon,
  orderings: [orderRankOrdering],
  description: 'Only publish words a client has agreed to share.',
  fields: [
    defineField({
      name: 'quote',
      title: 'What they said',
      type: 'text',
      rows: 4,
      validation: (rule) => [
        rule.required(),
        rule.max(320).warning('Shorter quotes are more likely to be read in full.'),
      ],
    }),
    defineField({
      name: 'name',
      title: 'Their name',
      type: 'string',
      description: 'First name only is fine, e.g. "Sarah".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Occasion',
      type: 'string',
      description: 'e.g. "Bride, March 2026" or "Mother of the bride".',
    }),
    newestFirstRankField('testimonial'),
  ],
  preview: { select: { title: 'name', subtitle: 'quote' } },
})
