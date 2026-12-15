import { defineCliConfig } from 'sanity/cli'

import { dataset, projectId } from './src/env'

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: 'brushedbyimelda',
  deployment: {
    appId: 'pxgp6powm2mjgdqmihfjgw3t',
    autoUpdates: true,
  },
  typegen: {
    // The website owns the GROQ queries, so TypeGen scans it and writes types back into it.
    path: '../web/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../web/src/sanity/types.gen.ts',
    // Query results are typed explicitly in each module's models.ts instead.
    overloadClientMethods: false,
  },
})
