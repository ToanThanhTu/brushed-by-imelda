import { defineArrayMember, defineField, type ImageValue } from 'sanity'

import { EMPHASIS_TIP, type PhotoSize } from './constants'
import { describePhotoSize, validateImageSize } from './validation'

/** Small uppercase line above a heading, e.g. "THE EXPERIENCE". */
export function eyebrowField() {
  return defineField({
    name: 'eyebrow',
    title: 'Small label above the heading',
    type: 'string',
    validation: (rule) =>
      rule.max(48).warning('Short labels read best, ideally under 48 characters.'),
  })
}

export function headingField(name = 'heading', title = 'Heading') {
  return defineField({
    name,
    title,
    type: 'string',
    description: EMPHASIS_TIP,
    validation: (rule) => rule.required(),
  })
}

/** Eyebrow plus heading: the opening of almost every section on the site. */
export function introFields() {
  return [eyebrowField(), headingField()]
}

/** A simple bulleted list of short sentences. */
export function pointsField(name: string, title: string, description?: string) {
  return defineField({
    name,
    title,
    type: 'array',
    description,
    of: [defineArrayMember({ type: 'string' })],
  })
}

interface PhotoFieldOptions {
  name: string
  title: string
  /** The slot's entry in PHOTO_SIZES. */
  size: PhotoSize
  /** What the photo is for, shown before the size guide. */
  purpose?: string
  required?: boolean
}

/**
 * Every photo upload goes through this, so each slot shows its own size guide under the
 * upload and rejects photos too small for where they appear.
 */
export function photoField({ name, title, size, purpose, required }: PhotoFieldOptions) {
  const guide =
    `Size: ${describePhotoSize(size)}. Upload the original photo, not a screenshot or one ` +
    'saved from Instagram; the website makes its own smaller copies. Then click the crop icon ' +
    'and drag the circle onto the face, so it is never cut off.'

  return defineField({
    name,
    title,
    type: 'siteImage',
    description: purpose ? `${purpose} ${guide}` : guide,
    validation: (rule) => {
      const sized = rule.custom<ImageValue>((value) => validateImageSize(value, size))
      return required ? sized.required() : sized
    },
  })
}
