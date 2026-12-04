import type { AuthOptions } from "next-auth";
import type { Adapter } from "next-auth/adapters";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { db } from "./prisma";

// Lives here, not in the route file: App Router route files may only export GET/POST/etc.,
// and pages/Server Actions will import these options to read the session (getServerSession).
export const authOptions: AuthOptions = {
  // The adapter makes NextAuth save users, linked accounts and sessions in our Postgres.
  // `as Adapter`: @auth/prisma-adapter is typed for Auth.js v5; v4's Adapter type differs slightly.
  adapter: PrismaAdapter(db) as Adapter,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
};
