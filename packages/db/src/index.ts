import { existsSync } from 'node:fs'

import { PrismaClient } from '@prisma/client'
import { config } from 'dotenv'

config({
  path: existsSync('../../pnpm-workspace.yaml') ? ['.env', '../../.env'] : '.env',
  quiet: true,
})

export const prisma = new PrismaClient()

export * from '@prisma/client'
