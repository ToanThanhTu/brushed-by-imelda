import { CogIcon } from '@sanity/icons/Cog'
import { defineArrayMember, defineField, defineType } from 'sanity'

import { introFields } from '../lib/fields'
import { warnPlaceholderNumber } from '../lib/validation'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'brand', title: 'Brand', default: true },
    { name: 'contact', title: 'Contact' },
    { name: 'area', title: 'Area & availability' },
    { name: 'seo', title: 'Search & sharing' },
  ],
  fields: [
    defineField({
      name: 'brandPrefix',
      title: 'Logo: small line',
      type: 'string',
      group: 'brand',
      initialValue: 'Brushed by',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'artistName',
      title: 'Logo: name',
      type: 'string',
      group: 'brand',
      initialValue: 'Imelda',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descriptor',
      title: 'What you do',
      type: 'string',
      group: 'brand',
      description: 'Shown under your name, e.g. "Hair & makeup artist".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Footer introduction',
      type: 'text',
      rows: 3,
      group: 'brand',
    }),
    defineField({
      name: 'topline',
      title: 'Announcement bar',
      type: 'string',
      group: 'brand',
      description: 'The thin line at the very top of every page. Leave empty to hide it.',
    }),
    defineField({
      name: 'cta',
      title: 'Enquiry band',
      type: 'object',
      group: 'brand',
      description: 'The coloured "Let\'s talk" band at the bottom of most pages.',
      fields: [
        ...introFields(),
        defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
      ],
    }),

    defineField({
      name: 'whatsappEnabled',
      title: 'Show WhatsApp',
      type: 'boolean',
      group: 'contact',
      initialValue: true,
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp number',
      type: 'string',
      group: 'contact',
      description:
        'Digits only, starting with 61 and without the first 0. For example 0412 345 678 becomes 61412345678.',
      hidden: ({ parent }) => parent?.whatsappEnabled === false,
      validation: (rule) => [
        rule.custom<string>((value, { document }) =>
          document?.whatsappEnabled === false || value
            ? true
            : 'Add your WhatsApp number, or switch "Show WhatsApp" off.',
        ),
        rule
          .regex(/^61\d{9}$/, { name: 'Australian mobile' })
          .error('Use digits only: 61 followed by 9 digits, e.g. 61412345678.'),
        rule.custom<string>(warnPlaceholderNumber).warning(),
      ],
    }),
    defineField({
      name: 'instagramEnabled',
      title: 'Show Instagram',
      type: 'boolean',
      group: 'contact',
      initialValue: true,
    }),
    defineField({
      name: 'instagramHandle',
      title: 'Instagram username',
      type: 'string',
      group: 'contact',
      description: 'Without the @, e.g. brushedbyimelda',
      hidden: ({ parent }) => parent?.instagramEnabled === false,
      validation: (rule) => [
        rule.custom<string>((value, { document }) =>
          document?.instagramEnabled === false || value
            ? true
            : 'Add your Instagram username, or switch "Show Instagram" off.',
        ),
        rule
          .regex(/^[A-Za-z0-9._]{1,30}$/, { name: 'Instagram username' })
          .error('Letters, numbers, dots and underscores only, without the @.'),
      ],
    }),
    defineField({
      name: 'email',
      title: 'Email address',
      type: 'string',
      group: 'contact',
      description: 'Optional. Leave empty to keep your email off the website.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'replyTime',
      title: 'How quickly you reply',
      type: 'string',
      group: 'contact',
      description: 'Completes the sentence "I usually reply within ...", e.g. "24 hours".',
    }),
    defineField({
      name: 'abn',
      title: 'ABN',
      type: 'string',
      group: 'contact',
      description: 'Optional. Shown in the footer.',
      validation: (rule) =>
        rule.regex(/^\d{2} ?\d{3} ?\d{3} ?\d{3}$/, { name: 'ABN' }).error('An ABN is 11 digits.'),
    }),

    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      group: 'area',
      initialValue: 'Sydney',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'region',
      title: 'State',
      type: 'string',
      group: 'area',
      initialValue: 'NSW',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'serviceAreas',
      title: 'Areas you cover',
      type: 'array',
      group: 'area',
      description:
        'Suburbs or regions, one per line. Also helps Google show you in local searches.',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'travelNote',
      title: 'Travel note',
      type: 'string',
      group: 'area',
      description: 'e.g. "Further afield and destination weddings on request".',
    }),
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'array',
      group: 'area',
      of: [defineArrayMember({ type: 'labelValue' })],
    }),

    defineField({
      name: 'defaultSeo',
      title: 'Default search & sharing',
      type: 'seo',
      group: 'seo',
      description: 'Used by any page that does not set its own.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
