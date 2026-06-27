# BioTrans-AI 2027 — Home Page Design Spec

**Date:** 2026-06-26  
**Status:** Approved

---

## Overview

Build the home page for the BioTrans-AI 2027 conference website. The page is composed of five independent section components, each in `src/features/home/`, re-exported from the barrel `src/features/home/index.ts`, and composed in `src/app/page.tsx`.

**Color palette:** Blue-600 / Slate-900 (matches navbar and footer)  
**Animations:** `motion/react` for entrance animations  
**No new dependencies required**

---

## Architecture

```
src/
├── features/
│   └── home/
│       ├── hero.tsx
│       ├── about.tsx
│       ├── themes.tsx
│       ├── awards.tsx
│       ├── call-for-papers.tsx
│       └── index.ts          ← re-exports all five
└── app/
    └── page.tsx              ← composes all five sections
```

`src/app/page.tsx` is a Server Component. All interactivity (image slider auto-advance) is handled inside client components with `'use client'`.

---

## Section 1 — Hero (`hero.tsx`)

**Layout:** Two-column split on desktop (50/50), stacked on mobile. Light dot-grid background (`bg-white` with CSS `radial-gradient` dot pattern).

### Left column
| Element | Detail |
|---|---|
| Date badge | Outlined pill: `JANUARY 6–9, 2027 · CHENNAI, INDIA` — blue border, blue text |
| Title | `BioTrans-AI` in `text-slate-900`, `2027` in `text-blue-600`, `text-5xl font-black` |
| Tagline | Left blue border, uppercase, `font-bold text-slate-700`: `ENGINEERING THE FUTURE IMPLANTS THROUGH AI INNOVATION` |
| Description | 2-sentence paragraph about the conference |
| Meta items | Two inline items with icons: `Guindy Campus / University of Madras, Chennai` and `SBAOI Invitations / Honoring Pioneer Research` |
| CTA | `Register Now` — blue gradient button (matches auth page style) linking to `/signup` |

### Right column — Image Gallery Card
| Element | Detail |
|---|---|
| Card | `rounded-2xl overflow-hidden shadow-xl` dark card |
| Badge | Top-left: `LIVE GALLERY SHOWCASE` — teal/blue outlined chip |
| Image area | `next/image` with `fill` and `object-cover`. Falls back to slate gradient placeholder when no image |
| Slide counter | Bottom overlay: `EXHIBIT N OF 6` in teal uppercase, bold caption below |
| Dot nav | 6 dots, active dot highlighted in teal/blue |
| Auto-advance | Every 4 seconds, loops |

### Gallery image setup (user instructions)
1. Create folder `public/gallery/`
2. Add images named `slide-1.jpg` through `slide-6.jpg`
3. Open `src/features/home/hero.tsx` and update the `slides` array with captions:
   ```ts
   const slides = [
     { src: '/gallery/slide-1.jpg', caption: 'University of Madras Heritage Gate' },
     // ...
   ]
   ```

---

## Section 2 — About (`about.tsx`)

**Background:** White. **Layout:** Two-column on desktop, stacked on mobile.

### Left
- `h2`: `About the Conference`
- 2–3 paragraphs: overview of BioTrans-AI 2027, SBAOI, venue significance

### Right — Stat cards (2×2 grid)
| Stat | Sub-label |
|---|---|
| 4 Days | Jan 6–9, 2027 |
| Chennai | University of Madras |
| SBAOI | Organised by |
| International | Participants |

Each card: blue-tinted background (`bg-blue-50`), blue icon, bold number/title, muted sub-label.

---

## Section 3 — Themes (`themes.tsx`)

**Background:** `bg-slate-900` (dark contrast break). **Layout:** 3×2 grid on desktop, 2×3 on tablet, 1-col on mobile.

### 6 Theme Cards
| # | Theme | Icon |
|---|---|---|
| 1 | AI in Biomaterials | `Brain` |
| 2 | Tissue Engineering | `Layers` |
| 3 | Drug Delivery Systems | `Pill` |
| 4 | Implant Design & Innovation | `Wrench` |
| 5 | Regenerative Medicine | `HeartPulse` |
| 6 | Translational Research | `FlaskConical` |

Each card: dark card background, blue icon, theme name, one-line description. Hover: card lifts (`translate-y-[-4px]`), blue border glow.

Section heading and sub-heading are white/slate-400 centered above the grid.

---

## Section 4 — Awards (`awards.tsx`)

**Background:** White (alternates back from dark themes section).

- `h2`: `SBAOI Awards & Honours`
- Sub-heading: `Recognising excellence in biomaterials research`
- 6-card grid (3×2 desktop, 2×3 tablet, 1-col mobile)

### Award Cards
| Award | Eligibility note |
|---|---|
| Chandra P. Sharma Award | Distinguished contribution to biomaterials |
| MAHE Young Scientist Award | Outstanding early-career researcher |
| Bajpai-Saha Student Award | Best student research presentation |
| Young Women Innovator Award | Recognising women leaders in science |
| Oral / Poster Award | Best oral and poster presentations |
| Best Thesis Award (UG-PG) | Outstanding undergraduate/postgraduate thesis |

Each card: trophy icon (gold/amber tint), award name bold, eligibility note in muted text.

---

## Section 5 — Call for Papers (`call-for-papers.tsx`)

**Background:** Blue gradient (`from-blue-600 to-slate-900`), white text.

### Deadline cards (4 cards in a row)
| Milestone | Placeholder date |
|---|---|
| Abstract Submission | 30 September 2026 |
| Full Paper Deadline | 31 October 2026 |
| Acceptance Notification | 30 November 2026 |
| Camera-Ready Deadline | 15 December 2026 |

Each deadline card: white/translucent card, milestone name, date in bold.

### CTAs
- Primary: `Submit Abstract` → `/login` (requires account)
- Secondary (outline): `Download Guidelines` → `#` (placeholder)

---

## `src/app/page.tsx`

```tsx
import { Hero, About, Themes, Awards, CallForPapers } from '@/features/home'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Themes />
      <Awards />
      <CallForPapers />
    </>
  )
}
```

Server Component — no `'use client'` directive needed at this level.

---

## Out of Scope
- Speaker profiles section (future)
- Schedule / programme page (future)
- Actual paper submission backend (future)
- Dark mode variants (future)
