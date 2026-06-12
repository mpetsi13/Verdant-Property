# Verdant Property — Implementation Plan

## Project Overview

**Verdant Property** is a luxury real estate platform built with an elite, editorial aesthetic. The design system centres on the **Alabaster & Slate** palette — ultra-premium off-white surfaces paired with deep matte slate typography — complemented by a native dark glassmorphism search hub, Verdant Digital Concierge, and a dynamic property grid layout switcher.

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
├── tailwind.config.ts
├── next.config.ts
├── package.json
├── src/
│   ├── app/
│   │   ├── globals.css            # Alabaster & Slate theme + search utilities
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── concierge/
│   │   │   └── ConciergeDrawer.tsx  # Slide-out AI concierge panel
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── SearchHub.tsx        # Dark glassmorphism hero search
│   │   │   └── PropertyGrid.tsx     # Filterable grid + layout switcher
│   │   ├── layout/
│   │   │   ├── Header.tsx           # Centered masthead nav
│   │   │   └── Footer.tsx
│   │   ├── property/
│   │   │   └── PropertyCard.tsx
│   │   └── ui/
│   │       └── BackToTop.tsx
│   ├── data/
│   │   └── properties.json
│   ├── lib/
│   │   ├── format.ts
│   │   ├── properties.ts
│   │   ├── search.ts
│   │   └── theme.ts
│   └── types/
│       └── property.ts
└── public/
```

## Design System — Alabaster & Slate

### Colour Palette

| Token | Value | Usage |
|-------|-------|-------|
| `alabaster` | `#fdfdfc` | Page body, sections below hero, concierge panel |
| `slate-900` | Tailwind `#0f172a` | Primary typography, headings, nav (scrolled) |
| `slate-600` | Tailwind `#475569` | Subtext, specs, labels, secondary nav |
| `slate-500` | Tailwind default | Price labels, layout switcher label |
| `slate-950/40` | — | Hero search hub glass background |
| `charcoal` | `#0f172a` | Footer background |
| `gold` | `#b8956a` | Hero accent rule only |

### Typography Rules

| Element | Style |
|---------|-------|
| Body, headings, nav links, property titles | `text-slate-900` |
| Labels, specs, subtext, descriptions | `text-slate-600` |
| Section labels | `.text-label` — `text-xs uppercase tracking-[0.2em] text-slate-600` |
| Masthead | Playfair Display, uppercase, `tracking-[0.25em]` |

### Page Background

Everything below the hero uses alabaster (`bg-[#fdfdfc]`). Pure sterile white is avoided on the page body.

## Global Navbar (Masthead)

Desktop: three-column grid — Buy/Rent | **VERDANT PROPERTY** | About/AI Concierge

- Scrolled state: `bg-[#fdfdfc]/95` with `text-slate-900` / `text-slate-600`
- Over hero: transparent with white text
- Mobile: centred brand + hamburger menu

## Hero

### Headline Copy

Simple, welcoming language for instant clarity:

- **Title:** "Find Your Next Beautiful Home."
- **Subtext:** "We help you find, buy, or rent the best houses in the United Kingdom. Simple, clean, and made for you."

### Text Readability

Two layers ensure white text never clashes with the background image:

1. **Global scrim:** `bg-gradient-to-b from-black/70 via-black/40 to-transparent`
2. **Text overlay box:** `bg-slate-950/30 backdrop-blur-md p-8 border border-white/10` wrapping headline and subtext

Headline uses `text-white`; subtext uses `text-white/90`.

### Native Dark Search Hub

Container blends into hero photography:

```
bg-slate-950/40 backdrop-blur-xl border border-white/10
```

| Element | Style |
|---------|-------|
| Tabs (Buy / Rent / Valuation) | Full-width `grid grid-cols-3 w-full`, `text-center`, equal columns with `border-r border-white/10` dividers |
| Active tab | `bg-white/10 font-medium text-white` |
| Input placeholders | `placeholder:text-white/50` |
| Field text | `text-white/90`, borderless |
| Desktop dividers | `border-r border-white/20` |
| Select arrows | Custom white SVG via `.search-select` utility |
| Search button | `bg-white/90 text-slate-900` — light contrast on dark glass |

Mobile: fields stack vertically with generous gap.

### Search Behaviour

URL params → `#properties` with client-side filtering via `src/lib/search.ts`.

## Property Grid

### Decluttered Cards

- No descriptions on grid view
- No image price badges
- Hierarchy: uppercase price (`text-slate-600`) → serif title (`text-slate-900`) → specs row (`text-slate-600`)
- Consistent `aspect-[4/3]` across all column layouts

### Dynamic Layout Switcher

Right-aligned above the grid, below section header:

```
View Layout:  [2]  [3]  [4]
```

React state: `const [columns, setColumns] = useState(3)`

| Selection | Grid Class |
|-----------|------------|
| 2 | `grid-cols-1 md:grid-cols-2` |
| 3 | `grid-cols-1 md:grid-cols-3` |
| 4 | `grid-cols-2 md:grid-cols-4` |

`PropertyCard` receives `columns` prop for responsive `sizes` optimisation.

## Verdant Digital Concierge

Renamed from "AI Adviser" to **AI Concierge** globally (navbar button + slide-out panel).

| Viewport | Width |
|----------|-------|
| Mobile | Full width |
| Desktop | `max-w-md` |

- Panel: `bg-[#fdfdfc]`, `border-l border-slate-200`
- Header: "VERDANT DIGITAL CONCIERGE" — serif, uppercase, tracked
- Input: underline field (`border-b border-slate-300 focus:border-slate-900`)
- Placeholder concierge responses (Phase 3: LLM integration)

## Back to Top

- Alabaster glassmorphism: `bg-[#fdfdfc]/80 border-slate-200/80`
- Fades in after 400px scroll
- Square, bottom-right

## Property Data Schema

```typescript
interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  saft: number;
  imageUrl: string;
  description: string; // Detail pages only
}
```

### Current Listings

| ID | Location | Price |
|----|----------|-------|
| vp-001 | Kensington, London | £6,750,000 |
| vp-002 | Chelsea, London | £4,250,000 |
| vp-003 | Mayfair, London | £12,500,000 |
| vp-004 | Cotswolds, Gloucestershire | £3,850,000 |
| vp-005 | Richmond upon Thames, London | £2,950,000 |
| vp-006 | Hampstead, London | £5,200,000 |

## Phase 1 — Completed

- [x] Next.js project scaffold
- [x] Alabaster & Slate luxury colour system
- [x] Centered masthead navbar with scroll-aware transparency
- [x] Full-bleed hero with vertical scrim gradient
- [x] Native dark glassmorphism hero search hub
- [x] Decluttered editorial property grid
- [x] Dynamic 2/3/4 column layout switcher
- [x] Verdant Digital Concierge slide-out panel
- [x] Glassmorphism Back to Top button
- [x] URL-driven search filtering

## Phase 2 — Property Directory Redesign (Split Feed + Map)

### Visual & Layout Overhaul

- **Brand Header Anchoring:** Fixed sticky header on `/properties` with `bg-[#faf9f6]/90 backdrop-blur-md z-50 border-b border-black/5` and centered brand logo.
- **Left Panel (Feed):** Warm off-white canvas `bg-[#faf9f6]`, lookbook-style cards with elegant serif font and tracked microfont (`tracking-[0.15em] text-[10px] uppercase text-slate-400`).
- **Right Panel (Map):** Ultra-dark slate/charcoal canvas `bg-[#0f1115]` with interactive glassmorphic price pins and subtle digital grid pattern.

### Roadmap Items

- [ ] New `/properties` page with Split Pane UI
- [ ] Adaptive layout for Header to support `/properties` page styling
- [ ] Stylized vector map canvas component with interactive pricing pins
- [ ] Interactivity (Hover scaling, linking pins to properties feed, responsive list/map toggle on mobile)
- [ ] Detail view integration and Enquiry forms (Phase 3)

## Development Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Design Principles

1. **Alabaster & Slate** — warm off-white surfaces, never sterile pure white on body
2. **Native integration** — search hub is dark glass embedded in the hero, not a floating white widget
3. **Magazine masthead** — centred brand, balanced flanking navigation
4. **Editorial restraint** — no clutter; photography and typography lead
5. **Five-star hospitality** — Concierge branding over generic "AI Adviser"
6. **User control** — dynamic grid layout switcher for browsing preference
