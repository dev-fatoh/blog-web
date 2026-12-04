# Plan: Generic Auth.js Reference README

## Goal
Create a comprehensive, standalone Auth.js reference document (framework-agnostic, with Next.js examples). Do NOT modify or overwrite the existing project `README.md`, and do NOT re-introduce Auth.js into the codebase (it was intentionally removed; the app uses custom cookie sessions in `src/lib/session.ts`).

## Decisions
- Deliverable: a NEW Markdown file at `docs/authjs.md` (new `docs/` directory). Project `README.md` stays untouched.
- Scope: generic Auth.js documentation, not a description of this repo's auth.
- Version target: Auth.js v5 (`next-auth@beta`, the App Router–era API). Note v4 differences where relevant.
- Accuracy: fetch the latest official docs during implementation to avoid stale API details.

## Tasks (ordered)
1. Create `docs/` directory and `docs/authjs.md`.
2. Add document title + a linked Table of Contents covering every section below.
3. **Overview** — what Auth.js is, what problem it solves, v5 vs v4 note.
4. **Core Concepts** — Providers (OAuth, Credentials, magic links), Adapters (database), Sessions (JWT vs database strategy), Callbacks (`jwt`, `session`, `signIn`, `redirect`), `authorize`, CSRF/events. Short definitions + when to use each.
5. **Installation** — `npm install next-auth@beta`; required env vars (`AUTH_SECRET`, provider keys); note `AUTH_SECRET` generation (`openssl rand -base64 32`).
6. **Configuration by framework** (code blocks):
   - Next.js App Router: `auth.ts` with `NextAuth({...})`, route handler `app/api/auth/[...nextauth]/route.ts`, `SessionProvider` in a client `Providers` component.
   - Next.js Pages Router (v4-style) brief example.
   - Node/Express brief example.
   - Credentials provider + database-backed user verification example.
7. **Environment variables** table (name, purpose, required?).
8. **TypeScript** — module augmentation for `session.user.id` / `jwt.id` (`.d.ts`).
9. **Best practices** — secrets management, httpOnly/secure cookies, least-privilege scopes, session strategy choice, protecting routes/middleware, rate limiting credentials, avoiding account enumeration, keeping tokens off the client.
10. **Security considerations** — CSRF, secure/secure-cookie in prod, rotating `AUTH_SECRET`, handling untrusted redirect URLs.
11. **Further reading** — links to authjs.dev docs and GitHub.
- Use clear headings, fenced code blocks with language hints, and tables where noted.
- Keep it self-contained; no dependency on this repo's source.

## Out of scope
- Editing `README.md`, `package.json`, or any source files.
- Installing or configuring Auth.js in this project.

## Validation
- Confirm `docs/authjs.md` exists and renders (headings, TOC anchors, code fences balanced).
- Verify `README.md` is unchanged (`git status` shows only the new `docs/authjs.md`).
- Cross-check code examples against current authjs.dev docs for v5 API accuracy.

## Note
Implementation requires creating a documentation file. If the current agent cannot write non-plan files, switch to an implementation-capable agent to execute this plan.