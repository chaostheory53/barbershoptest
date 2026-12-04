import NextAuth from "next-auth";
import { authOptions } from "@/app/_lib/auth";

// [...nextauth] is a catch-all: this one handler serves every auth URL
// (/api/auth/signin, /api/auth/callback/google, /api/auth/session, ...).
const handler = NextAuth(authOptions);

// GET: pages + session reads. POST: sign in / sign out forms.
export { handler as GET, handler as POST };
