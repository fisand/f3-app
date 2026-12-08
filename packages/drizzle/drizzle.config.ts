import { existsSync } from 'node:fs'

import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'

config({
  path: existsSync('../../pnpm-workspace.yaml') ? ['.env', '../../.env'] : '.env',
  quiet: true,
})

export default defineConfig({
  out: './output-postgresql',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL_UNPOOLED!,
  },
})
