import { defineField, defineType } from 'sanity'

export const credentialItem = defineType({
  name: 'credentialItem',
  title: 'Credential',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Course, certificate or achievement',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'detail',
      title: 'Where and when',
      type: 'string',
      description: 'e.g. "Academy name, 2024"',
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'detail' } },
})
