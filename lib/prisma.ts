import { PrismaClient } from '@prisma/client'
import { createPrismaAdapter } from './prisma-adapter.cjs'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  adapter: createPrismaAdapter(process.env.DATABASE_URL),
  log: ['error', 'warn'],
})

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
