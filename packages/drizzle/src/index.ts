import { existsSync } from 'node:fs'

import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/postgres-js'

config({
  path: existsSync('../../pnpm-workspace.yaml') ? ['.env', '../../.env'] : '.env',
  quiet: true,
})

const db = drizzle(process.env.DATABASE_URL!)

export { db }

export { eq } from 'drizzle-orm'
export * from './db/relations'
export * from './db/schema'
