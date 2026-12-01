import { defineType } from 'sanity'

import { introFields } from '../lib/fields'

export const sectionIntro = defineType({
  name: 'sectionIntro',
  title: 'Section heading',
  type: 'object',
  fields: introFields(),
})
