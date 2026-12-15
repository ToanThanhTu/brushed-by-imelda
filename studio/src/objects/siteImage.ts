import { ImageIcon } from '@sanity/icons/Image'
import { defineField, defineType } from 'sanity'

import { validateAltText } from '../lib/validation'

/**
 * The one photo type used everywhere on the site, so every image gets the same upload
 * guardrails: original files only, a focal point, and a description.
 *
 * Add it to a document with photoField(), never as a bare `type: 'siteImage'`: the size guide
 * and the minimum size depend on where the photo appears, so they live on each field.
 *
 * HEIC is left out of `accept` deliberately: Sanity stores it but does not list it as a
 * transform source, so it could upload fine and then fail to resize. Phones convert to
 * JPEG when sharing anyway.
 */
export const siteImage = defineType({
  name: 'siteImage',
  title: 'Photo',
  type: 'image',
  icon: ImageIcon,
  options: {
    hotspot: true,
    metadata: ['lqip', 'palette'],
    accept: 'image/jpeg,image/png,image/webp,image/avif,image/tiff',
  },
  fields: [
    defineField({
      name: 'alt',
      title: 'Describe the photo',
      type: 'string',
      description:
        'One short sentence describing what is in the photo, e.g. "Bride with soft glam makeup ' +
        'and a low chignon". Read aloud to blind visitors and used by Google Images.',
      validation: (rule) =>
        rule.custom<string>((alt, context) => validateAltText(alt, context.parent)),
    }),
  ],
})
