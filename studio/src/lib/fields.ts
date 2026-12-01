import { defineArrayMember, defineField } from 'sanity'

import { EMPHASIS_TIP } from './constants'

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
