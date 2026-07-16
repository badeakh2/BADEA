# Horizon Development Fund — Institutional Website

A premium, bilingual (English/Arabic, LTR/RTL) institutional website for a fictional
international development finance institution, "Horizon Development Fund." Built as an
original, modern reinterpretation of the kind of site used by development banks — not a
copy of any existing organization's code, content, or visual identity.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — build tooling
- **Tailwind CSS 3** — styling and design system
- **React Router 7** — client-side routing
- **Framer Motion** — entrance/scroll animations
- **Recharts** — dashboard charts (line, bar, donut, area)
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check (tsc -b) and produce a production build in dist/
npm run preview   # preview the production build locally
```

The production build has been verified to complete successfully with zero TypeScript
errors.

## Project Structure

```
src/
├── components/
│   ├── common/       # Button, Modal, Drawer, Accordion, Tabs, Pagination, Select,
│   │                  # SearchInput, FilterBar, StatusBadge, ProgressBar, Breadcrumbs,
│   │                  # BackToTop, EmptyState, Skeleton, ImageWithFallback, SocialIcons
│   ├── layout/        # Header, Footer, Logo
│   ├── navigation/    # MegaMenu, MobileNav
│   ├── cards/          # ProjectCard, CountryCard, PublicationCard, NewsCard,
│   │                    # FinancingCard, StatCard
│   ├── charts/         # ChartCard wrapper for Recharts
│   ├── forms/           # FormField, NewsletterForm
│   ├── projects/        # CountryMap (interactive regional visualization),
│   │                     # ProjectDetailModal
│   └── home/             # Homepage-only sections (Hero, ImpactDashboard, MapSection,
│                          # FeaturedProjects, StrategicPrioritiesPreview, etc.)
├── pages/               # One component per route (Home, About, WhatWeDo, Projects,
│                         # Countries, Partnerships, Sustainability, KnowledgeCenter,
│                         # News, NewsDetail, Procurement, Careers, Contact, Legal, 404)
├── data/                 # Mock content, separated from UI: projects, countries,
│                          # sectors, financingInstruments, publications, news,
│                          # partners, procurement, careers, sustainability,
│                          # dashboard stats, and the bilingual translations dictionary
├── context/              # LanguageContext (EN/AR + RTL/LTR switching)
├── hooks/                 # useCountUp, useScrollPosition, useScrollToTopOnRoute
├── types/                 # Shared TypeScript interfaces for every data shape
└── utils/                  # formatUSD/formatNumber/formatDate helpers
```

## Main Features

- **Bilingual, RTL-aware UI** — a centralized `translations.ts` dictionary and
  `LanguageContext` drive every UI string. Toggling the language switcher flips
  `document.documentElement.dir` between `ltr`/`rtl` live, persists the choice, and
  mirrors icons/layout via Tailwind logical properties (`ps-`, `pe-`, `start-`, `end-`).
- **Sticky header with mega menus** for "What We Do," "Projects," and "Knowledge
  Center," plus a mobile drawer with accordion sub-navigation.
- **Animated hero** with live impact statistics (count-up on scroll into view).
- **Interactive impact dashboard** — line/bar/donut charts (Recharts) with year and
  region filters, tooltips, legends, and responsive layouts.
- **Interactive regional project visualization** — a schematic country-marker map
  (no heavy map library) with sector/country/status/financing-type filtering and a
  project detail modal (objectives, impact, beneficiaries, financing terms, dates).
- **Full project, country, publication, news, procurement, and career directories**
  with search, filters, sorting, pagination, and modals — every button performs a
  real, working action.
- **Sustainability & ESG page** with performance indicators, a climate-finance trend
  chart, SDG cards, and case studies.
- **Procurement/Careers hub** with tabbed tenders, consulting opportunities, vendor
  registration, career vacancies, and internships, including "closing soon" badges.
- **Contact form and newsletter form** with client-side validation and simulated
  submission (no backend — this is intentional per project scope).
- **Accessibility**: semantic landmarks, one `<h1>` per page, visible focus rings,
  labeled buttons/inputs, `aria-live`/`role="alert"` form errors, keyboard-operable
  modals/drawers (Escape to close, focus management), `prefers-reduced-motion`
  support, and no bare clickable `<div>`s.

## Replacing the Placeholder Logo

The logo is a small inline SVG component: `src/components/layout/Logo.tsx`. Swap the
`<svg>` markup for an `<img>` tag pointing at your approved logo asset (place the file
in `public/` or `src/assets/`), and update the wordmark text/colors as needed. The
favicon lives at `public/favicon.svg`.

## Updating Mock Data

All content is intentionally decoupled from UI components and lives in `src/data/`.
Every mock file starts with a comment noting it is sample/demo data. To go live:

1. Replace the arrays/objects in the relevant `src/data/*.ts` file with data fetched
   from your API (the TypeScript interfaces in `src/types/index.ts` describe the exact
   shape expected, so a `fetch`/React Query hook can drop in with no component changes).
2. For downloadable publications/procurement notices, replace the placeholder
   `onClick={(e) => e.preventDefault()}` download links with real file URLs.

## Updating Translations

All UI copy lives in `src/data/translations.ts` as a nested `{ en: {...}, ar: {...} }`
dictionary, namespaced by section (`nav`, `hero`, `dashboard`, `contact`, ...). Add or
edit keys there — the `t('namespace.key')` helper from `useLanguage()` resolves them.
Bilingual data-record content (project titles, country profiles, publication
summaries, etc.) uses the `LocalizedText` shape (`{ en: string; ar: string }`) directly
inside each `src/data/*.ts` file, resolved with the `tx()` helper.

## Assumptions & Notes

- "Horizon Development Fund" is an entirely fictional institution created for this
  project; all statistics, projects, countries, partners, and staff/vacancy details
  are illustrative mock data, clearly isolated in `src/data/` for later replacement.
- No backend exists. The contact form and newsletter form simulate submission
  client-side with a short delay and a success state, as requested.
- The "interactive map" is a schematic, dependency-free country-marker visualization
  rather than a full GIS/map library, to keep the bundle lean and avoid unnecessary
  complexity, while still supporting country selection, filtering, and a detail panel.
- Hero/section imagery uses royalty-free Unsplash photo URLs; `ImageWithFallback`
  gracefully degrades to a placeholder icon if any image fails to load (useful in
  network-restricted environments).
- Social icons use small custom inline SVGs because the installed `lucide-react`
  major version no longer ships brand/social icons.

## Production Build Confirmation

`npm run build` (`tsc -b && vite build`) completes successfully with **zero
TypeScript errors** and produces a deployable `dist/` bundle (route-level code
splitting via `React.lazy` keeps the initial payload lean).
