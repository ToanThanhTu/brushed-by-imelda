import { SearchIcon } from '@sanity/icons/Search'
import { defineField, defineType } from 'sanity'

import { PHOTO_SIZES } from '../lib/constants'
import { photoField } from '../lib/fields'

export const seo = defineType({
  name: 'seo',
  title: 'Search & sharing',
  type: 'object',
  icon: SearchIcon,
  description: 'How this page appears in Google results and when the link is shared on WhatsApp.',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'title',
      title: 'Page title in Google',
      type: 'string',
      description: 'Leave empty to use the page name.',
      validation: (rule) =>
        rule.max(60).warning('Google cuts titles off after about 60 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Description in Google',
      type: 'text',
      rows: 3,
      description: 'One or two sentences that make someone want to click.',
      validation: (rule) =>
        rule.max(160).error('Keep it under 160 characters or Google cuts it off.'),
    }),
    photoField({
      name: 'image',
      title: 'Sharing image',
      size: PHOTO_SIZES.sharing,
      purpose:
        'Shown when the link is shared on WhatsApp, Facebook or Messenger, cropped to a wide shape.',
    }),
  ],
})
