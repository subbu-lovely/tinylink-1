import { PrismaClient } from "@prisma/client";

// Create PrismaClient using a direct database URL
export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL, // your .env DATABASE_URL
    },
  },
});
