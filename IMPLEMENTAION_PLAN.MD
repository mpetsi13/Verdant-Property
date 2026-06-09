# Verdant Property — Implementation Plan

## Project Overview

**Verdant Property** is a luxury real estate platform built with an elite, editorial aesthetic. The design system centres on the **Alabaster & Slate** palette, a split-screen hero featuring a bespoke luxury kitchen photograph, industry-standard header utilities, accreditation badges, and advanced property card metrics with shortlist/compare functionality.

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x | App Router, SSR, image optimisation |
| React | 19.x | UI components |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling with `@theme` tokens |
| next/font | — | Inter (sans) + Playfair Display (serif) |

## File Tree

```
Verdant Property/
├── IMPLEMENTAION_PLAN.MD
├── public/
│   └── images/
│       └── hero-kitchen.png       # Bespoke luxury kitchen hero asset
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx             # ShortlistProvider wrapper
│   │   └── page.tsx
│   ├── components/
│   │   ├── concierge/
│   │   │   └── ConciergeDrawer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx           # Split layout + kitchen BG
│   │   │   ├── AccreditationBadges.tsx
│   │   │   ├── SearchHub.tsx
│   │   │   └── PropertyGrid.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx         # Utilities + nav capsules
│   │   │   └── Footer.tsx
│   │   ├── property/
│   │   │   └── PropertyCard.tsx   # Status, rent, compare
│   │   └── ui/
│   │       └── BackToTop.tsx
│   ├── context/
│   │   └── ShortlistContext.tsx
│   ├── data/
│   │   └── properties.json
│   ├── lib/
│   │   ├── format.ts
│   │   ├── properties.ts
│   │   ├── search.ts
│   │   └── theme.ts
│   └── types/
│       └── property.ts
```

## Design System — Alabaster & Slate

| Token | Value | Usage |
|-------|-------|-------|
| Alabaster | `#fdfdfc` | Page body below hero |
| `slate-900` | Tailwind | Primary typography, headings |
| `slate-600` | Tailwind | Subtext, specs, labels |
| `slate-500` | Tailwind | Layout switcher label |

## Hero — Kitchen Asset & Split Layout

### Background Image

- **Asset:** `public/images/hero-kitchen.png` (luxury open-plan kitchen — wooden dining table, skylights, slate-gray island)
- **Rendering:** `next/image` with `object-cover object-center`

### Contrast Layers

1. Global scrim: `from-black/60 via-black/30 to-black/50`
2. Left vignette: `from-black/40 to-transparent`
3. Copy plate: `bg-black/30 backdrop-blur-md rounded-xl border border-white/10`

### Desktop Split (`lg:`)

```
┌─────────────────────────────────────────────────────┐
│  [Copy + Badges]          [Search Console]          │
│  lg:max-w-xl              lg:max-w-md                │
│  lg:items-center          lg:justify-between        │
└─────────────────────────────────────────────────────┘
```

- Mobile: stacked (copy first, search below)
- Desktop: vertically centred two-column split

### Headline Copy

- **Title:** "Find Your Next Beautiful Home."
- **Subtext:** "We help you find, buy, or rent the best houses in the United Kingdom. Simple, clean, and made for you."

### Accreditation Badges

Below subtext: **ARLA Propertymark** · **NAEA** · **The Property Ombudsman**

Style: `text-[10px] uppercase tracking-widest text-white/50` with `border border-white/10`

## Header Utilities

### Nav Legibility Capsules

When not scrolled, left and right link groups wrapped in:

```
bg-white/10 backdrop-blur-md border border-white/5 px-4 py-2
```

Centred masthead remains outside capsules.

### Left Utilities

| Control | Options |
|---------|---------|
| Buy / Rent | Nav links |
| Currency | GBP £, EUR €, USD $ (UI state) |
| Language | EN, FR, DE (UI state) |

### Right Utilities

| Control | Action |
|---------|--------|
| About | Anchor link |
| AI Concierge | Opens ConciergeDrawer |
| My Account | User icon → `#contact` |
| Shortlist | Heart icon + dynamic badge count |

## Search Hub

### Container

`bg-slate-950/40 backdrop-blur-xl border border-white/10`

### Tabs (full-width grid)

`grid grid-cols-3 w-full` — **BUY** · **RENT** · **INSTANT VALUATION**

### Inputs

- `text-white placeholder:text-white/80`
- Desktop: `border-r border-white/20` dividers
- Custom white select arrows via `.search-select`

## Property Data Schema

```typescript
type PropertyStatus = "available" | "under_offer";

interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  saft: number;
  imageUrl: string;
  description: string;
  status: PropertyStatus;
  rentMonthly: number;
}
```

### Rental Display

`formatRentRates(rentMonthly)` → `£6,500 pm / £1,500 pw` (weekly = monthly / 4.33)

### Current Listings

| ID | Status | Rent/mo |
|----|--------|---------|
| vp-001 | available | £6,500 |
| vp-002 | under_offer | £4,800 |
| vp-003 | available | £12,000 |
| vp-004 | available | £4,200 |
| vp-005 | under_offer | £3,200 |
| vp-006 | available | £5,500 |

## Property Cards

- **Status tag** (image overlay): Available (`bg-white/90`) or Under Offer (`bg-slate-900/80`)
- **Compare checkbox** (top-right): toggles `ShortlistContext`
- **Price** → **Title** → **Rent pm/pw** → **Specs**

## Shortlist System

`ShortlistContext` provides:

- `toggleShortlist(id)`
- `isShortlisted(id)`
- `count` — displayed on header heart badge

Wrapped in `layout.tsx` via `ShortlistProvider`.

## Property Grid Layout Switcher

`useState(3)` — options 2, 3, 4 columns:

| Count | Grid Class |
|-------|------------|
| 2 | `grid-cols-1 md:grid-cols-2` |
| 3 | `grid-cols-1 md:grid-cols-3` |
| 4 | `grid-cols-2 md:grid-cols-4` |

## Verdant Digital Concierge

Slide-out panel triggered by "AI Concierge" in navbar. Off-white background, underline input, placeholder responses.

## Phase 1 — Completed

- [x] Alabaster & Slate colour system
- [x] Bespoke kitchen hero image
- [x] Desktop split hero layout
- [x] Accreditation badges
- [x] Header nav capsules + utilities (currency, language, account, shortlist)
- [x] Dark glass search hub with Instant Valuation tab
- [x] Property status tags, rent rates, compare checkbox
- [x] ShortlistContext with header badge
- [x] Dynamic grid layout switcher
- [x] AI Concierge drawer
- [x] Back to Top button

## Phase 2 — Roadmap

- Property detail pages (`/properties/[id]`)
- Currency conversion API
- Concierge LLM integration
- Dedicated shortlist page
- CMS integration
- Contact form backend

## Development Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```
