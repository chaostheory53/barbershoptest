import { PrismaPg } from "@prisma/adapter-pg";
// Prisma 7 generates the client into our project instead of node_modules/@prisma/client.
import { PrismaClient } from "@/app/generated/prisma/client";

// Teaches TypeScript that globalThis has a `cachedPrisma` property.
// Must be `var`: only `var` declarations become properties of globalThis (`let`/`const` don't).
declare global {
  var cachedPrisma: PrismaClient | undefined;
}

// Prisma 7: the client no longer connects by itself; a driver adapter (here: node-postgres) does.
function createPrismaClient() {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
  return new PrismaClient({ adapter });
}

let prisma: PrismaClient;
if (process.env.NODE_ENV === "production") {
  prisma = createPrismaClient();
} else {
  // Dev hot reload re-runs this module on every save. globalThis survives reloads,
  // so we reuse one client instead of opening a new connection pool each time.
  if (!globalThis.cachedPrisma) {
    globalThis.cachedPrisma = createPrismaClient();
  }
  prisma = globalThis.cachedPrisma;
}

export const db = prisma;
