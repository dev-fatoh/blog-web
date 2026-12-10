# Creative Thought Agency — Blog App

A full-stack blog application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **PostgreSQL via TypeORM**. It includes cookie-based authentication, user profiles with image upload, likes, comments, post search, and a responsive dark/light themeable UI.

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
  - **Search** (`PostSearch`): debounced, reflected in the `?q=` query param; matches title/content (case-insensitive).
  - **Likes**: per-user toggle backed by a `PostLike` row (one like per user per post). Sign-in required; heart fills when liked.
  - **Comments**: signed-in users comment from a modal on the single-post page; counts show on cards; newest first.
  - Author info (avatar, name, publish date) via `UserInfo`; content excerpts on cards.
- **Theming** — dark/light toggle persisted to `localStorage`, driven by CSS variables; respects `prefers-reduced-motion`.
- **Responsive, accessible UI** — CSS Modules, visible focus states, semantic markup, reduced-motion support, `aria-live` feedback.

---

## Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, CSS Modules, `lucide-react` icons |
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
    blog/[id]/              # single post (like, comments, author)
    profile/                # current user's profile + new-post modal
    userPosts/[id]/         # posts by a given author
  components/
    commentForm/            # comment modal
    likeButton/             # like toggle (heart + count)
    newPostModal/           # create-post modal
    navbar/                 # responsive nav + mobile drawer
    postCard/               # blog list card (excerpt, author, comment count)
    postImage/              # next/image wrapper with fallback
    profileAvatar/          # avatar with upload overlay
    searchPosts/            # debounced search input (?q=)
    userInfo/               # author + publish-date block
  context/                  # AuthContext, ThemeContext
  entities/                 # User, Post, PostLike, Comments
  lib/                      # data-source, typeorm-cli, password, session, format, comments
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
| GET | `/api/posts` | List posts (latest 10, ascending) |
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
- The `ThemeProvider` uses `useSyncExternalStore` for a hydration-safe, reactive theme.
- Remote images are allowed from `images.pexels.com`, `picsum.photos`, and `images.unsplash.com` (`next.config.ts`).
- Interactive elements include visible `:focus-visible` states and `prefers-reduced-motion` fallbacks.

---

## Scripts

```bash
npm run dev              # start dev server
npm run build            # production build
npm start                # serve production build
npx eslint .             # lint
npx tsc --noEmit         # typecheck
npm run migration:run    # apply migrations
```

---

## Notes & Limitations

- **Session cookie is not signed** — it stores the raw user id and is forgeable. Hiding UI is UX only; always authorize on the server. Signing/encrypting the cookie is the recommended hardening step.
- **Uploads** are written to `public/uploads` (fine for local Node hosting). On serverless/edge (e.g. Vercel) the filesystem is read-only — use object storage (S3, etc.) and store that URL instead.
- **Stale config**: `next.config.ts` still lists `mysql2` in `serverExternalPackages` even though the app now uses PostgreSQL (`pg`); `npm run lint` uses `next lint`, which Next 16 removed (use `npx eslint .`).
- **Performance**: `PostCard` fetches each post's author individually (N+1) on the blog list; consider a join/eager load at scale.
- `docs/authjs.md` is a standalone Auth.js reference and is not used by this project.