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
│   │   ├── page.tsx
│   │   └── properties/
│   │       └── page.tsx           # Split-screen property directory
│   ├── components/
│   │   ├── concierge/
│   │   │   └── ConciergeDrawer.tsx
│   │   ├── directory/
│   │   │   ├── PropertyDirectory.tsx   # 50/50 split-screen directory layout
│   │   │   ├── DirectoryFilterRibbon.tsx
│   │   │   ├── DirectoryFeedCard.tsx
│   │   │   └── DirectoryMapCanvas.tsx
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
│   │   ├── directory.ts           # Directory filters, sort, map positions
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

- Serif headline (`font-serif text-2xl`): *"Where is your property located?"*
- Step label + metadata: `tracking-widest text-[10px] uppercase text-slate-400`
- Borderless input with high-contrast placeholder: "Enter postcode or street address..."
- Continue advances to Step 2 when address is non-empty
- Prefills from SearchHub location field if already entered (skips to Step 2 when address present)

### Step 2 — Property Type Grid

- Serif headline: *"What type of property?"*
- 2×2 grid: **House**, **Apartment**, **Maisonette**, **Penthouse**
- Card labels + step/address summaries: `tracking-widest text-[10px] uppercase text-slate-400`
- Cards: `flex items-center justify-center text-center mx-auto` — content centred horizontally and vertically
- Borders: ultra-faint default (`border-white/10`), seamless `duration-300` transition to charcoal hover (`hover:border-slate-700`); selected state matches charcoal tint
- Subtle `scale-[1.02]` on hover
- Selecting a type advances to Step 3

### Step 3 — Size & Finish

- Serif headline: *"How many bedrooms?"*
- Step label, property summary, and field label: `tracking-widest text-[10px] uppercase text-slate-400`
- Bedroom capsules: **1**, **2**, **3**, **4**, **5+**
- Capsules: `flex items-center justify-center text-center mx-auto` inside a centred flex-wrap row
- Style: `rounded-full border border-slate-100 px-4 py-2` with `duration-300` hover to `border-slate-700`
- Selected state: solid `bg-slate-900 text-white` with inverted micro label (`text-white`)
- Inner panel: `bg-[#fdfdfc]/95 rounded-xl` for high-contrast controls
- Primary action: **Generate Valuation Dossier** — `bg-slate-900` full-width charcoal button
- Success state: serif headline + microfont confirmation copy + Close (placeholder until backend wired)

### Typography Hierarchy (Modal)

| Role | Treatment |
|------|-----------|
| Main questions (h2) | `font-serif text-2xl` — Playfair Display |
| Helper text, step labels, card labels, summaries | `tracking-widest text-[10px] uppercase text-slate-400` |
| Primary CTAs | `text-xs uppercase tracking-widest` on charcoal/white buttons |

### Interaction — Hover & Selection

| Element | Default | Hover | Selected |
|---------|---------|-------|----------|
| Property type card | `border-white/10` | `border-slate-700` + `scale-[1.02]` | `border-slate-700 bg-white/20` |
| Bedroom capsule | `border-slate-100` | `border-slate-700` | `border-slate-900 bg-slate-900 text-white` |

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

## Property Directory — Split-Screen Layout

**Route:** `/properties`  
**Component:** `src/components/directory/PropertyDirectory.tsx`  
**Trigger:** Header **Buy** / **Rent** links route to the directory view.

### Layout Framework (Desktop)

```
┌──────────────────────────────────────────────────────────────────┐
│  Filter Ribbon — Price Range | Bedrooms | Property Type | Sort    │
├───────────────────────────────┬──────────────────────────────────┤
│  Left 50% — Scrollable Feed   │  Right 50% — Sticky Map Canvas   │
│  bg-[#fdfdfc]                 │  bg-slate-800 (muted slate)      │
│  DirectoryFeedCard × n        │  absolute price badge buttons      │
└───────────────────────────────┴──────────────────────────────────┘
```

- Mobile: filter ribbon → feed stack → map canvas (`h-80`) below
- Desktop: `lg:flex-row` 50/50 split; map panel sticky below header
- Viewport height: `min-h-[calc(100dvh-5rem)]` with `pt-20` header offset

### Map Panel Container (Critical Layout)

The right panel wrapper in `PropertyDirectory.tsx` must carry explicit sizing and background — never rely on `h-full` alone (collapses to white when parent height is unresolved):

| Property | Class |
|----------|-------|
| Position | `sticky top-20 self-start` — pins below fixed header |
| Height (desktop) | `lg:h-[calc(100vh-120px)]` — full viewport minus header + filter ribbon |
| Height (mobile) | `h-80` |
| Width | `w-full lg:w-1/2` |
| Background | `bg-[#1e293b]` on wrapper **and** canvas — ensures visible slate even if inner layers fail |

Inner `DirectoryMapCanvas` fills wrapper with `h-full min-h-[20rem] bg-[#1e293b]`. Decorative texture layers use `pointer-events-none`; price badges sit at `z-20` with `shadow-md shadow-black/40` for contrast on dark canvas.

### Filter Ribbon

Thin alabaster bar (`bg-[#fdfdfc] border-b border-slate-100`):

| Control | Options |
|---------|---------|
| Price Range | Any Price · Up to £3M · £3M–£5M · £5M–£10M · £10M+ |
| Bedrooms | Any · 4+ · 5+ · 6+ · 7+ |
| Property Type | All Types · House · Townhouse · Penthouse · Manor |
| Sort | Price H→L · Price L→H · Bedrooms Most/Fewest |

Selectors: borderless `bg-transparent text-[10px] uppercase tracking-widest text-slate-600`  
Listing count: `tracking-widest text-[10px] uppercase text-slate-400`

### Left Panel — Feed Cards

**Component:** `DirectoryFeedCard.tsx`

| Element | Treatment |
|---------|-----------|
| Image | Borderless `aspect-[16/10]` container, hover scale |
| Status | `tracking-widest text-[10px] uppercase text-slate-500` — "AVAILABLE" / "UNDER OFFER" |
| Title | `font-serif text-xl lg:text-2xl text-slate-900` |
| Rent line | `text-sm font-medium text-slate-900` — `£8,500 pm / £1,960 pw` via `formatRentRates()` |
| Meta | Location + sale price in `text-xs text-slate-500` |

Cards separated by `divide-y divide-slate-100`. Hover syncs active map badge.

### Right Panel — Map Canvas

**Components:** `PropertyDirectory.tsx` (wrapper) + `DirectoryMapCanvas.tsx` (canvas)

- Wrapper: `sticky top-20 self-start lg:h-[calc(100vh-120px)] bg-[#1e293b]`
- Canvas: `relative h-full min-h-[20rem] w-full overflow-hidden bg-[#1e293b]`
- Gradient overlay: `from-[#1e293b] via-slate-900 to-slate-950` + subtle grid texture
- Region label: "London & Home Counties" in micro uppercase white/40 (`z-10`)
- Price badges: absolute-positioned at `z-20`, floating above all texture layers

```html
rounded-full bg-slate-900 text-white text-xs px-3 py-1 font-medium
shadow-md shadow-black/40 transition-transform hover:scale-105
```

- Active badge inverts to `bg-white text-slate-900 scale-105 shadow-lg`
- Labels via `formatPriceCompact()` → e.g. `£12.5M`, `£6.8M`
- Positions defined in `lib/directory.ts` (`MAP_POSITIONS` per property id)
- Click badge scrolls feed card into view

### Directory Filter Logic

**Module:** `src/lib/directory.ts`

```typescript
interface DirectoryFilters {
  priceRange: "any" | "under_3m" | "3m_5m" | "5m_10m" | "over_10m"
  bedrooms: "any" | "4" | "5" | "6" | "7"
  propertyType: "all" | "house" | "townhouse" | "penthouse" | "manor"
  sort: "price_desc" | "price_asc" | "beds_desc" | "beds_asc"
}
```

Property type inferred from listing title keywords (penthouse, townhouse, manor, house).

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
- [x] Valuation modal luxury typography hierarchy (serif questions + tracked micro labels)
- [x] Valuation modal centred selection elements and refined hover borders
- [x] Property status tags, rent rates, compare checkbox
- [x] ShortlistContext with header badge
- [x] Dynamic grid layout switcher
- [x] AI Concierge drawer
- [x] Back to Top button
- [x] Split-screen Property Directory (`/properties`) with filter ribbon, feed + map panels

## Phase 2 — Roadmap

- Interactive map integration (Mapbox / Google Maps)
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
