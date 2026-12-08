import { existsSync } from 'node:fs'

import { config } from 'dotenv'
import { defineConfig } from 'prisma/config'

config({
  path: existsSync('../../pnpm-workspace.yaml') ? ['.env', '../../.env'] : '.env',
  quiet: true,
})

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations-postgresql' },
})
