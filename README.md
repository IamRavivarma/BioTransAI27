# BioTrans AI 2027

Next.js 16 conference website.

## Recent updates

### Authentication (better-auth)

Real authentication was added, replacing the previous fake `setTimeout`-based
login/signup flows.

- **Library:** [better-auth](https://www.better-auth.com/) v1.7.1, with
  `drizzle-orm` (Postgres, via a Supabase-hosted database) as the storage
  adapter.
- **Providers:** email/password, and Google OAuth.
- **Server config:** `src/lib/auth.ts` — defines the `betterAuth` instance
  (email/password + Google social provider) backed by `drizzleAdapter`.
- **Client:** `src/lib/auth-client.ts` — `createAuthClient` exporting
  `useSession`, `signIn`, `signUp`, `signOut` for use in client components.
- **API route:** `src/app/api/auth/[...all]/route.ts` — catch-all handler
  (`toNextJsHandler`) that serves all better-auth endpoints under
  `/api/auth/*`.
- **Database schema:** `src/lib/db/schema.ts` — Drizzle tables `user`,
  `session`, `account`, `verification`, matching better-auth's expected
  schema. Push schema changes to Postgres with `pnpm drizzle-kit push`.
- **Pages wired up:**
  - `src/app/login/page.tsx` — email/password sign-in + "Sign in with
    Google", with toast error handling, redirects to `/` on success.
  - `src/app/signup/page.tsx` — email/password sign-up + "Sign up with
    Google", same error/success handling, redirects to `/` on success.
  - `src/components/navbar.tsx` — session-aware; shows the logged-in user's
    name and a Logout action when a session exists, otherwise Login/Register
    links.
  - `src/app/forgotpassword/page.tsx` — UI only for now; real password reset
    requires configuring an email provider (`sendResetPassword` in
    `auth.ts`), not yet implemented.
- **Environment variables** (in `.env.local`, not committed):
  `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`,
  `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, plus the Supabase client SDK
  vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).

## Commands

```bash
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # Run Biome linter (biome check)
pnpm format     # Auto-format with Biome (biome format --write)
pnpm drizzle-kit push   # Sync Drizzle schema to the Postgres database
```

There is no test suite configured.

## Architecture

Next.js 16 App Router project using React 19 with the React Compiler enabled
(`reactCompiler: true` in `next.config.ts`). Package manager is **pnpm**.

**Directory layout:**
- `src/app/` — Next.js App Router pages and layouts. Each route has a
  `page.tsx`.
- `src/features/` — Feature modules (e.g. `home/`, `about/`). Each has an
  `index.ts` barrel export. Route-level page components in `src/app/`
  import from the corresponding feature.
- `src/components/ui/` — Shared UI primitives, wrapping `@base-ui/react`
  primitives with `cva` variants and the project's design tokens.
- `src/lib/db/` — Drizzle client (`index.ts`) and schema (`schema.ts`).
- `src/lib/auth.ts` / `src/lib/auth-client.ts` — better-auth server/client
  setup.
- `src/lib/utils.ts` — `cn()` utility (clsx + tailwind-merge).

**Path alias:** `@/` maps to `src/`.

**Styling:** Tailwind CSS v4 with PostCSS. Fonts: Geist Sans, Geist Mono,
Inter (loaded via `next/font/google` in the root layout).

**Linting/Formatting:** Biome (not ESLint/Prettier). Config in
`biome.json` — 2-space indentation, recommended rules, Next.js and React
domain rules enabled, import organization auto-sorted.
