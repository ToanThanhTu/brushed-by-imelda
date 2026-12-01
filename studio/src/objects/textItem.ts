import { defineField, defineType } from 'sanity'

/** A titled short paragraph: steps, values and booking policies all use it. */
export const textItem = defineType({
  name: 'textItem',
  title: 'Item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
  ],
})
