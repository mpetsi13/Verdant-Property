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
│   │   ├── valuation/
│   │   │   └── ValuationModal.tsx # Multi-step instant valuation funnel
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

## Header — Rigid Three-Column Grid

Desktop: `grid grid-cols-3 items-center w-full justify-between`

| Column | Alignment | Contents |
|--------|-----------|----------|
| 1 | `justify-self-start` | Buy, Rent, GBP £, EN |
| 2 | `justify-self-center` | VERDANT PROPERTY masthead only |
| 3 | `justify-self-end` | About, AI Concierge, My Account |

Nav blur capsules on columns 1 and 3 when not scrolled. Mobile: hamburger, centred brand, shortlist heart.

## Search Hub — Reconstructed Layout

Wider panel: `lg:w-[32rem] lg:max-w-xl`

1. **Tabs** — equal `grid-cols-3`, `whitespace-nowrap`: BUY | RENT | INSTANT VALUATION
2. **Location** — full-width row below tabs, placeholder: "Enter postcode or location..." (valuation tab: "Enter postcode or street address...")
3. **Filters** — Min beds | Max price | Search button in `sm:grid-cols-[1fr_1fr_auto]`, all contained inside the glass panel (hidden on Instant Valuation tab)
4. **Instant Valuation CTA** — full-width "Start Valuation" button when valuation tab is active

## Instant Valuation Funnel — Multi-Step Modal

**Component:** `src/components/valuation/ValuationModal.tsx`  
**Trigger:** When the **Instant Valuation** tab is active and the user focuses the location field or submits the search console (`SearchHub` opens modal instead of routing).

### Modal Shell

| Property | Class / behaviour |
|----------|-------------------|
| Overlay | `fixed inset-0 bg-black/50 backdrop-blur-sm` with fade transition |
| Card | `rounded-2xl border border-white/20 bg-white/15 backdrop-blur-xl` |
| Animation | Scale `95 → 100` + opacity on open; body scroll locked |
| Progress | Ultra-thin track at absolute top (`h-px bg-white/20`); fill width = step ÷ 3 |

### Step 1 — Location Capture

- Serif headline: *"Where is your property located?"*
- Borderless input with high-contrast placeholder: "Enter postcode or street address..."
- Continue advances to Step 2 when address is non-empty
- Prefills from SearchHub location field if already entered (skips to Step 2 when address present)

### Step 2 — Property Type Grid

- 2×2 grid: **House**, **Apartment**, **Maisonette**, **Penthouse**
- Labels: `text-[11px] uppercase tracking-widest`
- Cards: minimal borders (`border-white/30`), hover/selected `border-slate-900`, subtle `scale-[1.02]` on hover
- Selecting a type advances to Step 3

### Step 3 — Size & Finish

- Bedroom capsules: **1**, **2**, **3**, **4**, **5+**
- Style: `rounded-full border border-slate-200 px-4 py-2 text-xs text-slate-800 hover:border-slate-900`
- Selected state: solid `bg-slate-900 text-white`
- Inner panel: `bg-[#fdfdfc]/95 rounded-xl` for high-contrast controls
- Primary action: **Generate Valuation Dossier** — `bg-slate-900` full-width charcoal button
- Success state: confirmation copy + Close (placeholder until backend wired)

### State Model

```typescript
step: 1 | 2 | 3
address: string
propertyType: "house" | "apartment" | "maisonette" | "penthouse" | null
bedrooms: "1" | "2" | "3" | "4" | "5+" | null
submitted: boolean
```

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
- [x] Multi-step Instant Valuation funnel modal (location → type → bedrooms)
- [x] Property status tags, rent rates, compare checkbox
- [x] ShortlistContext with header badge
- [x] Dynamic grid layout switcher
- [x] AI Concierge drawer
- [x] Back to Top button

## Phase 2 — Roadmap

- Valuation dossier backend / email integration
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
