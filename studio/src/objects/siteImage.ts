import { ImageIcon } from '@sanity/icons/Image'
import { defineField, defineType, type ImageValue } from 'sanity'

import { validateAltText, validateImageSize } from '../lib/validation'

/**
 * The one photo type used everywhere on the site, so every image gets the same upload
 * guardrails: original files only, a focal point, and a description.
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
  description:
    'Upload the original photo, straight from your phone or your photographer. Do not resize, ' +
    'compress or screenshot it first: the website makes its own smaller copies automatically, ' +
    'and a photo that arrives already shrunk can never be made sharp again. Then click the ' +
    'crop icon and drag the circle onto the face, so it is never cut off.',
  options: {
    hotspot: true,
    metadata: ['lqip', 'palette'],
    accept: 'image/jpeg,image/png,image/webp,image/avif,image/tiff',
  },
  validation: (rule) => rule.custom<ImageValue>(validateImageSize),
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
