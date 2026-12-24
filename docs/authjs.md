# Auth.js Documentation

A comprehensive reference for **Auth.js** (formerly NextAuth.js) — an open-source authentication library for the web. This guide covers the library's design, core concepts, installation, framework configuration, and production best practices.

> **Project note:** Auth.js (`next-auth@beta`) **is** used in this repository for GitHub login (see `src/auth.ts`). This document is a standalone, framework-agnostic reference. The library's own docs now live under [Better Auth](https://better-auth.com/blog/authjs-joins-better-auth); always cross-check against the official source at [authjs.dev](https://authjs.dev).

---

## Table of Contents

1. [Overview](#1-overview)
2. [Core Concepts](#2-core-concepts)
   - [Providers](#providers)
   - [Adapters](#adapters)
   - [Sessions](#sessions)
   - [Callbacks](#callbacks)
   - [Events](#events)
3. [Installation](#3-installation)
4. [Environment Variables](#4-environment-variables)
5. [Configuration by Framework](#5-configuration-by-framework)
   - [Next.js (App Router)](#nextjs-app-router)
   - [Next.js (Pages Router)](#nextjs-pages-router)
   - [Express](#express)
   - [SvelteKit](#sveltekit)
6. [Authentication Methods](#6-authentication-methods)
   - [OAuth](#oauth)
   - [Credentials](#credentials)
   - [Magic Links](#magic-links)
7. [Sessions in Practice](#7-sessions-in-practice)
8. [TypeScript](#8-typescript)
9. [Protecting Routes](#9-protecting-routes)
10. [Best Practices](#10-best-practices)
11. [Security Considerations](#11-security-considerations)
12. [Upgrading & Further Reading](#12-upgrading--further-reading)

---

## 1. Overview

Auth.js is a secure, standards-based authentication library. It handles the full sign-in lifecycle — redirecting to identity providers, exchanging tokens, issuing sessions, and exposing the current user — behind a small, consistent API.

Key characteristics:

- **Framework-agnostic core** with dedicated packages per framework (`next-auth`, `@auth/sveltekit`, `@auth/express`, `@auth/qwik`).
- **Provider-based**: add social logins, email magic links, or your own credentials flow by registering providers.
- **Pluggable persistence** via database adapters (Prisma, Drizzle, TypeORM, MongoDB, and more).
- **Two session strategies**: stateless **JWT** or stateful **database** sessions.
- **Secure defaults**: encrypted tokens, CSRF protection, and `httpOnly` cookies out of the box.

> **v5 vs v4:** Auth.js v5 (`next-auth@beta`) is the App Router–era rewrite with a single `NextAuth()` entry point that exports `handlers`, `auth`, `signIn`, and `signOut`. v4 used `NextAuth(req, res, options)` with a `[...nextauth]` API route and `getServerSession`. Examples below target **v5**.

---

## 2. Core Concepts

### Providers

A **provider** is an authentication method. Auth.js ships with 100+ built-in providers and lets you define custom ones.

| Provider type | Examples | When to use |
| --- | --- | --- |
| OAuth / OIDC | GitHub, Google, Auth0, Okta | Social / enterprise SSO; least password handling |
| Email (magic link) | Nodemailer, Resend, Postmark | Passwordless email sign-in |
| Credentials | Custom username/password | Existing user stores; you verify credentials |
| WebAuthn / Passkeys | Built-in | Phishing-resistant, passwordless |

```ts
// auth.ts
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub, Google],
});
```

### Adapters

An **adapter** connects Auth.js to your database so it can persist users, accounts, sessions, and verification tokens. Adapters are optional — required for database sessions and for OAuth account linking, optional for pure JWT/credentials setups.

```ts
import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";

export const { handlers, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [/* ... */],
});
```

Official adapters include Prisma, Drizzle, TypeORM, MikroORM, Sequelize, Kysely, MongoDB, Supabase, Upstash Redis, and more.

### Sessions

Auth.js supports two session strategies:

- **JWT (default for Credentials):** a signed/encrypted token stored in a cookie. Stateless, no DB lookup per request. **Credentials provider requires JWT.**
- **Database:** a session record stored via an adapter. Enables server-side revocation and richer session data.

```ts
export const { handlers, auth } = NextAuth({
  session: { strategy: "jwt" }, // or "database"
  providers: [/* ... */],
});
```

### Callbacks

Callbacks are async functions that run at defined points, letting you customize tokens and sessions.

| Callback | Runs when | Typical use |
| --- | --- | --- |
| `signIn` | During sign-in | Allow/deny sign-in, gate by domain |
| `jwt` | Token created/updated | Add custom claims (e.g. `id`, `role`) |
| `session` | Session accessed | Expose custom fields to the client |
| `redirect` | After sign-in/out | Validate/redirect to safe URLs |
| `authorized` | In middleware/`proxy` | Route protection logic |

```ts
callbacks: {
  async jwt({ token, user }) {
    if (user) token.id = user.id;
    return token;
  },
  async session({ session, token }) {
    if (session.user && token.id) session.user.id = token.id as string;
    return session;
  },
},
```

### Events

Events are side-effect hooks (audit logging, analytics) that never block auth.

```ts
events: {
  async signIn({ user }) { /* log */ },
  async signOut({ session }) { /* audit */ },
},
```

---

## 3. Installation

Install the package for your framework:

```bash
# Next.js
npm install next-auth@beta

# SvelteKit
npm install @auth/sveltekit

# Express
npm install @auth/express

# Qwik
npm run qwik add auth
```

Then generate a secret (the only strictly required env var):

```bash
npx auth secret
```

This writes `AUTH_SECRET` into your framework's env file (e.g. `.env.local` for Next.js). To generate manually:

```bash
openssl rand -base64 32
```

Create the config file `auth.ts` and export the framework init result:

```ts
// auth.ts
import NextAuth from "next-auth";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [],
});
```

---

## 4. Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `AUTH_SECRET` | Yes | Encrypts tokens and verification hashes. Use a long random value. |
| `AUTH_URL` | Prod (some hosts) | Canonical base URL; auto-detected on Vercel. |
| `AUTH_TRUST_HOST` | Self-hosted | Trust the `Host`/`X-Forwarded-*` headers behind a proxy. |
| Provider keys | Per provider | e.g. `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, `AUTH_GOOGLE_ID`. |
| Email keys | For magic links | e.g. `EMAIL_SERVER`, `EMAIL_FROM`. |

Store secrets in your platform's secret manager — never commit them.

---

## 5. Configuration by Framework

### Next.js (App Router)

**1. Config** — `auth.ts` at the project root:

```ts
// auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        // Return a user object on success, or null to fail.
        if (credentials?.email === "demo@example.com") {
          return { id: "1", name: "Demo", email: "demo@example.com" };
        }
        return null;
      },
    }),
  ],
});
```

**2. Route handler** — `app/api/auth/[...nextauth]/route.ts`:

```ts
import { handlers } from "@/auth";

export const runtime = "nodejs";
export const { GET, POST } = handlers;
```

**3. Keep the session fresh (optional)** — in Next.js 16 `middleware.ts` was renamed to `proxy.ts`:

```ts
// proxy.ts
export { auth as proxy } from "@/auth";
```

**4. Client provider** — wrap the app so client components can read the session:

```tsx
// app/providers.tsx
"use client";
import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
```

```tsx
// app/layout.tsx
import Providers from "./providers";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### Next.js (Pages Router)

v5 supports the App Router handler above even if the rest of the app uses `pages/`. For a v4-style Pages Router API route:

```ts
// pages/api/auth/[...nextauth].ts
import NextAuth from "next-auth";
import { authOptions } from "../../../auth";

export default NextAuth(authOptions);
```

### Express

```ts
// src/routes/auth.route.ts
import { ExpressAuth } from "@auth/express";
import express from "express";

const app = express();
app.set("trust proxy", true); // behind a reverse proxy
app.use("/auth/*", ExpressAuth({ providers: [/* ... */] }));
```

### SvelteKit

```ts
// src/auth.ts
import { SvelteKitAuth } from "@auth/sveltekit";

export const { handle } = SvelteKitAuth({ providers: [/* ... */] });
```

```ts
// src/hooks.server.ts
export { handle } from "./auth";
```

---

## 6. Authentication Methods

### OAuth

```ts
import GitHub from "next-auth/providers/github";

providers: [
  GitHub({
    clientId: process.env.AUTH_GITHUB_ID,
    clientSecret: process.env.AUTH_GITHUB_SECRET,
  }),
];
```

### Credentials

Use when you own the user store. **Requires the JWT session strategy.** Return `null` to reject.

```ts
import Credentials from "next-auth/providers/credentials";

providers: [
  Credentials({
    credentials: { email: { type: "email" }, password: { type: "password" } },
    async authorize(credentials) {
      const user = await verifyUser(credentials.email, credentials.password);
      return user ?? null;
    },
  }),
];
```

### Magic Links

```ts
import Nodemailer from "next-auth/providers/nodemailer";

providers: [
  Nodemailer({
    server: process.env.EMAIL_SERVER,
    from: process.env.EMAIL_FROM,
  }),
];
```

---

## 7. Sessions in Practice

**Server Component / route handler:**

```tsx
// app/dashboard/page.tsx
import { auth } from "@/auth";

export default async function Dashboard() {
  const session = await auth();
  if (!session) return <p>Please sign in.</p>;
  return <p>Hello, {session.user?.email}</p>;
}
```

**Client Component:**

```tsx
"use client";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Account() {
  const { data: session, status } = useSession();
  if (status === "loading") return <p>Loading…</p>;
  if (!session) return <button onClick={() => signIn()}>Sign in</button>;
  return (
    <>
      <p>Signed in as {session.user?.email}</p>
      <button onClick={() => signOut()}>Sign out</button>
    </>
  );
}
```

---

## 8. TypeScript

Augment the Auth.js types to expose custom fields (`session.user.id`, JWT `id`):

```ts
// types/next-auth.d.ts
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
  interface User {
    id: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
  }
}
```

Ensure the declaration file is included by `tsconfig.json` (it is by default under `src/`).

---

## 9. Protecting Routes

**Route protection in `proxy.ts` (Next.js 16) / `middleware.ts` (older):**

```ts
// proxy.ts
import { auth } from "@/auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const onDashboard = req.nextUrl.pathname.startsWith("/dashboard");
  if (onDashboard && !isLoggedIn) {
    const url = new URL("/login", req.nextUrl.origin);
    return Response.redirect(url);
  }
  return undefined;
});

export const config = { matcher: ["/dashboard/:path*"] };
```

**Server-side gate:**

```tsx
const session = await auth();
if (!session) redirect("/login");
```

---

## 10. Best Practices

- **Keep `AUTH_SECRET` out of source control**; rotate it periodically and on suspected compromise (rotation invalidates existing tokens).
- **Prefer OAuth or magic links** over handling raw passwords when possible.
- **Choose the right session strategy**: JWT for stateless/credentials; database when you need server-side revocation.
- **Expose only what the client needs** via the `session` callback; keep secrets and sensitive claims server-side.
- **Validate redirect targets** in the `redirect` callback to avoid open-redirect abuse.
- **Protect routes at the edge and the server**; never rely on hiding UI alone.
- **Rate-limit and lock out** credential attempts; log failures without leaking which accounts exist.
- **Set secure cookie flags in production** (`secure`, `httpOnly`, `sameSite`) — defaults handle this; don't weaken them.
- **Type your session** so `session.user.id` is available and checked at compile time.

---

## 11. Security Considerations

- **CSRF protection** is built in for state-changing auth requests; do not bypass it.
- **HTTPS only in production**; `AUTH_URL`/`AUTH_TRUST_HOST` must be correct behind proxies.
- **Least-privilege OAuth scopes** — request only the scopes you use.
- **Account enumeration**: return generic errors ("Invalid email or password") from credential checks.
- **Token storage**: Auth.js keeps tokens in `httpOnly` cookies — never move them to `localStorage`.
- **Dependency hygiene**: pin versions and review the provider/adapter packages you add.

---

## 12. Upgrading & Further Reading

- **Migrating to v5:** see the official [Migrating to v5](https://authjs.dev/getting-started/migrating-to-v5) guide (notably `middleware.ts` → `proxy.ts` in Next.js 16).
- **Project status:** Auth.js is now part of [Better Auth](https://better-auth.com/blog/authjs-joins-better-auth); new projects may prefer it.
- **Official documentation:** [authjs.dev](https://authjs.dev)
- **GitHub:** [nextauthjs/next-auth](https://github.com/nextauthjs/next-auth)
- **CLI for secrets:** [cli.authjs.dev](https://cli.authjs.dev)

---

*This reference is maintained independently and is not affiliated with the Auth.js project. Verify all APIs against the official documentation before shipping.*