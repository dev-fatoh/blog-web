import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { getDb } from "@/lib/data-source";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [GitHub],
  trustHost: true,
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider !== "github" || !profile?.email) return false;
      try {
        const db = await getDb();
        const email = profile.email.toLowerCase();
        const existing = await db
          .getRepository("User")
          .findOne({ where: { email } });
        if (!existing) {
          await db.getRepository("User").save(
            db.getRepository("User").create({
              name: profile.name ?? profile.login ?? email,
              email,
              photoUrl: profile.avatar_url ?? null,
            }),
          );
        }
        return true;
      } catch {
        return false;
      }
    },
  },
});
