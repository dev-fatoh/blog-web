# Creative Thought Agency — Blog App

A full-stack blog application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **MySQL via TypeORM**. It includes a responsive, themeable UI, cookie-based authentication, user profiles with image upload, and per-post likes.

---

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Environment Variables](#environment-variables)
6. [Authentication](#authentication)
7. [Database & Entities](#database--entities)
8. [API Routes](#api-routes)
9. [UI & Theming](#ui--theming)
10. [Scripts](#scripts)
11. [Notes & Limitations](#notes--limitations)

---

## Features

- **Authentication** — sign up, sign in, sign out with an httpOnly session cookie.
  - Client-side + server-side validation.
  - Duplicate-email detection: existing accounts are redirected to the login page.
  - Reactive auth state via a shared `AuthProvider` context (navbar updates instantly, no full reload).
- **Navbar** — responsive desktop/mobile (drawer) navigation.
  - Shows **Sign up / Sign in** when signed out; **Profile** + user name + **Logout** when signed in.
  - Accessible mobile drawer: focus trap, Escape to close, scroll lock, focus restore.
- **Profile page** (`/profile`) — server-rendered from the current session.
  - Default avatar (`noavatar.png`); upload a custom image via the center **+ / edit** overlay (POST, stored in `public/uploads`).
  - Account info, post count, and a grid of recent posts.
  - **New Post** modal to publish a post owned by the logged-in user.
- **Blog** — post list and single-post pages.
  - **Like** button (heart icon) with optimistic UI; persists an atomic increment to the DB.
- **Theming** — dark/light toggle persisted to `localStorage`, driven by CSS variables; respects `prefers-reduced-motion`.
- **Responsive, accessible UI** — CSS Modules, visible focus states, semantic markup, reduced-motion support.

---

## Tech Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, CSS Modules, `lucide-react` icons |
| Language | TypeScript (strict) |
| Database | MySQL |
| ORM | TypeORM (Active-Record `BaseEntity`) |
| Auth | Custom cookie sessions (`src/lib/session.ts`), scrypt password hashing |

---

## Project Structure

```text
src/
  app/
    (auth)/            # sign-in / sign-up pages + shared auth styles
    api/
      auth/            # signup, login, logout, me
      posts/           # list/create posts, like a post
      profile/avatar/  # profile image upload
      users/[id]/
    blog/[id]/         # single post (with like button)
    profile/           # current user's profile + new-post modal
  components/          # navbar, cards, likeButton, newPostModal, profileAvatar, ...
  context/             # AuthContext, ThemeContext
  entities/            # User, Post (TypeORM)
  lib/                 # data-source, password, session, format
  types/               # shared types
public/uploads/        # user-uploaded profile images (gitignored)
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (see below)
cp .env.local .env.local   # or create .env.local manually

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> The database schema is synchronized automatically on first run (`synchronize: true` in `src/lib/data-source.ts`) for local prototyping.

---

## Environment Variables

Create `.env.local` (gitignored):

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=my_data
```

---

## Authentication

- **Passwords** are hashed with Node's `crypto.scrypt` (`src/lib/password.ts`), stored as `salt:hash`.
- **Sessions** use an httpOnly, `sameSite=lax`, `secure` (in production) cookie holding the user id (`src/lib/session.ts`).
- **Reactive state** is provided by `AuthProvider` (`src/context/AuthContext.tsx`), which hydrates from `/api/auth/me` and exposes `login`, `signup`, `logout` that update the UI immediately.

---

## Database & Entities

- **`User`** — `id`, `name`, `email` (unique), `password`, `photoUrl`, `createdAt`, `posts`.
- **`Post`** — `id`, `title`, `content`, `photoUrl`, `authorId`, `likes` (default `0`), `createdAt`, `updatedAt`, `author`.

---

## API Routes

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create account (409 if email exists) |
| POST | `/api/auth/login` | Verify credentials, set session |
| POST | `/api/auth/logout` | Clear session |
| GET | `/api/auth/me` | Current user or `null` |
| GET | `/api/posts` | List posts |
| POST | `/api/posts` | Create a post (auth required) |
| POST | `/api/posts/[id]/like` | Atomically increment a post's likes |
| POST | `/api/profile/avatar` | Upload profile image (multipart, auth required) |
| GET | `/api/users/[id]` | Fetch a user with posts |

---

## UI & Theming

- Theme tokens live in `src/app/globals.css` (`[data-theme="light"]` overrides).
- The `ThemeProvider` uses `useSyncExternalStore` for a hydration-safe, reactive theme.
- All interactive elements include visible `:focus-visible` states and `prefers-reduced-motion` fallbacks.

---

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm start        # serve production build
npx eslint .     # lint
npx tsc --noEmit # typecheck
```

---

## Notes & Limitations

- **Session cookie is not signed** — it stores the raw user id and is forgeable. Hiding UI is UX only; always authorize on the server. Signing/encrypting the cookie is the recommended hardening step.
- **Uploads** are written to `public/uploads` (fine for local Node hosting). On serverless/edge (e.g. Vercel) the filesystem is read-only — use object storage (S3, etc.) and store that URL instead.
- `synchronize: true` is for local prototyping; use migrations (`synchronize: false`) in production.
- `docs/authjs.md` is a standalone Auth.js reference and is not used by this project.