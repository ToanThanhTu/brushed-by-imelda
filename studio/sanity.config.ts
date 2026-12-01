import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'

import { dataset, projectId } from './src/env'
import { SINGLETON_ACTIONS, SINGLETON_TYPES } from './src/lib/constants'
import { schemaTypes } from './src/schemaTypes'
import { structure } from './src/structure'

const isDev = process.env.NODE_ENV === 'development'

export default defineConfig({
  name: 'default',
  title: 'Brushed by Imelda',
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    // The GROQ playground is a developer tool; keep it out of Imelda's Studio.
    ...(isDev ? [visionTool()] : []),
  ],
  schema: {
    types: schemaTypes,
    // Singletons are created once by the seed script, never from the "New document" menu.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    // Singletons can be published or reverted, but never duplicated or deleted.
    actions: (input, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? input.filter(({ action }) => action !== undefined && SINGLETON_ACTIONS.has(action))
        : input,
  },
})
