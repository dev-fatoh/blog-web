# Creative Thought Agency — Blog App

A full-stack blog application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **PostgreSQL via TypeORM**, **Chakra UI v3**, and **TanStack Query**. It includes cookie-based authentication, user profiles with image upload, likes, comments, paginated post listing, and a responsive dark/light themeable UI.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Environment Variables](#environment-variables)
6. [Database & Migrations](#database--migrations)
7. [Authentication](#authentication)
8. [Entities](#entities)
9. [API Routes](#api-routes)
10. [UI & Theming](#ui--theming)
11. [Scripts](#scripts)
12. [Notes & Limitations](#notes--limitations)

---

## Features

- **Authentication** — sign up, sign in, sign out with an httpOnly session cookie.
  - Client-side + server-side validation; duplicate emails return `409` and redirect to login.
  - Reactive auth state via a shared `AuthProvider` context (navbar updates instantly, no full reload).
- **Navbar** — responsive desktop/mobile (drawer) navigation.
  - Signed out: **Sign up / Sign in**. Signed in: **Profile**, your capitalized name, and **Logout** (absolute red badge under the logo on mobile).
  - Accessible mobile drawer: focus trap, Escape to close, scroll lock, focus restore.
- **Profile page** (`/profile`) — server-rendered from the current session; redirects to `/login` when signed out.
  - Default avatar (`noavatar.png`); upload a custom image via the center **+ / edit** overlay (POST, saved to `public/uploads`).
  - Account info, post count, and a grid of recent posts.
  - **New Post** modal to publish a post owned by the logged-in user.
- **Blog** — post list (`/blog`) and single-post pages (`/blog/[id]`).
  - **Pagination**: server-paginated via React Query (`?page=`, 6 posts per page) with a Chakra UI `Pagination` control — numbered page buttons with a highlighted active page and large Prev/Next triggers. One request per page change: `staleTime` is 30s so a page you just viewed comes from the cache, and `placeholderData: keepPreviousData` keeps the current page on screen (dimmed, with an "Updating…" note) until the next one arrives.
  - **Loading state**: a single centered medium spinner (`src/app/loading.tsx` + shared `PageSpinner`) covers every route transition.
  - **Likes**: per-user toggle backed by a `PostLike` row (one like per user per post). Sign-in required; heart fills when liked.
  - **Comments**: signed-in users comment from a modal on the single-post page; counts show on cards; newest first.
  - Author info (avatar, name, publish date) via `UserInfo`; content excerpts on cards.
- **Theming** — dark/light toggle persisted to `localStorage`, driven by CSS variables; respects `prefers-reduced-motion`. Chakra UI components are themed from the same CSS variables via a custom Chakra system (see [UI & Theming](#ui--theming)).
- **Responsive, accessible UI** — CSS Modules with consistent breakpoints (1024px / 768px / 480px), fluid `clamp()` typography, visible focus states, semantic markup, reduced-motion support, `aria-live` feedback.

---

## Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router; webpack dev/build — see Notes) |
| UI | React 19, Chakra UI v3 (Emotion), TanStack Query, CSS Modules, `lucide-react` icons |
| Language | TypeScript (strict) |
| Database | PostgreSQL (`pg` driver) |
| ORM | TypeORM — string-named repositories (`getRepository("Post")`), migrations |
| Auth | Custom cookie sessions (`src/lib/session.ts`), scrypt password hashing |

---

## Project Structure

```text
src/
  app/
    (auth)/                 # sign-in / sign-up pages + shared auth styles
    api/
      auth/                 # signup, login, logout, me
      posts/                # list/create posts
      posts/[id]/           # get post, toggle like, comments
      profile/avatar/       # profile image upload
      users/[id]/           # fetch a user (allowlisted fields)
    blog/PostsClient.tsx      # React Query post list + Chakra pagination
    blog/[id]/              # single post (like, comments, author)
    profile/                # current user's profile + new-post modal
    userPosts/[id]/         # posts by a given author
    loading.tsx             # global centered page spinner (all routes)
    providers.tsx           # TanStack Query provider
  components/
    commentForm/            # comment modal
    footer/                 # site footer
    likeButton/             # like toggle (heart + count)
    newPostModal/           # create-post modal
    navbar/                 # responsive nav + mobile drawer
    postCard/               # blog list card (excerpt, author, comment count)
    postImage/              # next/image wrapper with fallback
    profileAvatar/          # avatar with upload overlay
    ui/                     # Chakra provider, custom theme system, toaster, tooltip, page spinner
    userInfo/               # author + publish-date block
  context/                  # AuthContext, ThemeContext
  entities/                 # User, Post, PostLike, Comments
  lib/                      # data-source, typeorm-cli, password, session, format, comments, api, posts.server
  migrations/               # TypeORM migrations
  types/                    # shared types
public/uploads/             # user-uploaded profile images (gitignored)
docs/authjs.md              # standalone Auth.js reference (not used by this app)
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local (see Environment Variables)

# 3. Apply database migrations
npm run migration:run

# 4. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Create `.env.local` (gitignored):

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_DATABASE=my_data
```

---

## Database & Migrations

The schema is owned by **TypeORM migrations** (`synchronize: false` in `src/lib/data-source.ts` and `src/lib/typeorm-cli.ts`).

```bash
npm run migration:generate   # generate a migration from entity changes
npm run migration:run        # apply migrations
npm run migration:revert     # revert the last migration
```

A PostgreSQL database must exist before running migrations.

The whole schema lives in one initial migration (`src/migrations/1796414206980-Init.ts`): `user`, `post`, `post_like`, `comments` plus their foreign keys. It runs clean on an empty database, so `npm run migration:run` is all a fresh install (or a new Neon database) needs.

---

## Authentication

- **Passwords** are hashed with Node's `crypto.scrypt` (`src/lib/password.ts`), stored as `salt:hash`.
- **Sessions** use an httpOnly, `sameSite=lax`, `secure` (in production) cookie holding the user id (`src/lib/session.ts`).
- **Reactive state** is provided by `AuthProvider` (`src/context/AuthContext.tsx`), which hydrates from `/api/auth/me` and exposes `login`, `signup`, `logout` that update the UI immediately.

---

## Entities

- **`User`** — `id`, `name`, `email` (unique), `password`, `photoUrl`, `createdAt`, `posts`.
- **`Post`** — `id`, `title`, `content`, `photoUrl`, `authorId`, `likes` (default `0`), `createdAt`, `updatedAt`, `author`.
- **`PostLike`** — `id`, `userId`, `postId`; `@Unique(["userId","postId"])` enforces one like per user per post.
- **`Comments`** — `id`, `body`, `postId`, `userId`, `createdAt`, `post`, `user` (table `comments`).

---

## API Routes

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create account (409 if email exists) |
| POST | `/api/auth/login` | Verify credentials, set session |
| POST | `/api/auth/logout` | Clear session |
| GET | `/api/auth/me` | Current user or `null` |
| GET | `/api/posts?page=` | List posts (latest first, 6 per page; `{ items, meta }` with `pageSize`, `totalPosts`, `totalPages`) |
| POST | `/api/posts` | Create a post (auth required) |
| GET | `/api/posts/:id` | Fetch one post (allowlisted fields + author) |
| POST | `/api/posts/:id/like` | Toggle like for the signed-in user (auth required) |
| POST | `/api/posts/:id/comments` | Add a comment (auth required, ≤1000 chars) |
| POST | `/api/profile/avatar` | Upload profile image (multipart, auth required) |
| GET | `/api/users/:id` | Fetch a user with posts (allowlisted fields) |

Server responses allowlist safe fields — password hashes are never serialized.

---

## UI & Theming

- Theme tokens live in `src/app/globals.css` (`[data-theme="light"]` overrides).
- The `ThemeProvider` uses `useSyncExternalStore` for a hydration-safe, reactive theme — it is the single theme source of truth (no `next-themes`).
- **Chakra UI** is themed from the same CSS variables: `src/components/ui/system.ts` creates a custom Chakra system (`createSystem(defaultConfig, …)`) whose semantic tokens (`bg`, `fg`, `border`, plus a `brand` palette from `--btn`/`--btn-text`) resolve through `var(--…)` values, so Chakra components follow the app's light/dark toggle automatically. The provider (`src/components/ui/provider.tsx`) mounts the Chakra `Toaster` alongside `ChakraProvider`. Currently used for the blog pagination, spinners, and toasts; the rest of the UI remains CSS Modules (avatars render as circles via explicit square sizes + `object-fit: cover`).
- Remote images are allowed from `images.pexels.com`, `picsum.photos`, and `images.unsplash.com` (`next.config.ts`).
- Interactive elements include visible `:focus-visible` states and `prefers-reduced-motion` fallbacks.

---

## Scripts

```bash
npm run dev              # start dev server (next dev --webpack)
npm run build            # production build (next build --webpack)
npm start                # serve production build
npx eslint .             # lint
npx tsc --noEmit         # typecheck
npm run migration:run    # apply migrations
```

---

## Notes & Limitations

- **Session cookie** is HMAC-signed (see `src/lib/session.ts`). Hiding UI is UX only; always authorize on the server.
- **Uploads** are written to `public/uploads` (fine for local Node hosting). On serverless/edge (e.g. Vercel) the filesystem is read-only — use object storage (S3, etc.) and store that URL instead.
- **Lint script**: `npm run lint` runs `eslint .` (Next 16 removed `next lint`).
- **Webpack instead of Turbopack**: the `dev`/`build` scripts pass `--webpack`. Turbopack loads two copies of `@emotion/react` (CJS + ESM), which breaks Emotion SSR hydration for Chakra with a `<style data-emotion>` mismatch error (vercel/next.js#91411); webpack resolves a single instance. Also keep `@chakra-ui/react` out of `serverExternalPackages` — externalizing it causes the same duplicate-React failure during prerender.
- **Performance**: post lists batch-load authors and comment counts in `src/lib/posts.server.ts` (no per-card queries).
- `docs/authjs.md` is a standalone Auth.js reference and is not used by this project.