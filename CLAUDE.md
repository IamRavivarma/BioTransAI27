# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start dev server
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # Run Biome linter (biome check)
pnpm format     # Auto-format with Biome (biome format --write)
```

There is no test suite configured.

## Architecture

Next.js 16 App Router project using React 19 with the React Compiler enabled (`reactCompiler: true` in `next.config.ts`). Package manager is **pnpm**.

**Directory layout:**
- `src/app/` — Next.js App Router pages and layouts. Each route has a `page.tsx`.
- `src/features/` — Feature modules (e.g. `home/`, `about/`). Each has an `index.ts` barrel export. Route-level page components in `src/app/` should import from the corresponding feature.
- `src/components/ui/` — Shared UI primitives. Components here wrap `@base-ui/react` primitives with `cva` variants and the project's design tokens.
- `src/lib/utils.ts` — `cn()` utility (clsx + tailwind-merge).

**Path alias:** `@/` maps to `src/`.

**Styling:** Tailwind CSS v4 with PostCSS. Fonts: Geist Sans, Geist Mono, Inter (loaded via `next/font/google` in the root layout).

**UI components:** Built on `@base-ui/react` (accessible headless primitives) styled with `class-variance-authority`. When adding new UI components, follow the pattern in `src/components/ui/button.tsx`: wrap the Base UI primitive, define variants with `cva`, and export both the component and the variants object.

**Linting/Formatting:** Biome (not ESLint/Prettier). Config in `biome.json` — 2-space indentation, recommended rules, Next.js and React domain rules enabled, import organization auto-sorted.
