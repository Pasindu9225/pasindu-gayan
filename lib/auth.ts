import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { NextResponse } from "next/server";
import { checkPassword } from "./password";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  pages: { signIn: "/admin" },
  providers: [
    CredentialsProvider({
      name: "Admin",
      credentials: { username: {}, password: {} },
      async authorize(credentials) {
        const user = process.env.ADMIN_USERNAME;
        // Always check the password, so a wrong username takes as long as a wrong password.
        const ok = checkPassword(credentials?.password ?? "", process.env.ADMIN_PASSWORD_HASH);
        return ok && user && credentials?.username === user ? { id: "admin", name: user } : null;
      },
    }),
  ],
};

/** Returns a 401 response when the caller isn't signed in, otherwise null. */
export async function denyUnlessAdmin() {
  const session = await getServerSession(authOptions);
  return session ? null : NextResponse.json({ error: "Sign in first" }, { status: 401 });
}
