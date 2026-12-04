# AGENTS.md

This document describes the project for developers and AI agents working on this codebase.

## Project Overview

**Student Companion** is a free, registration-free web companion for South African university
students: campus maps, a study hub, daily education news, places near campus, and a CampusAI
chat preview. It is independent — never imply affiliation with any university or NSFAS.

**Continue from the roadmap in [PLAN.md](PLAN.md).** Milestone 1 (product surface) is done;
pick up the next unchecked milestone.

### Tech Stack

| Layer         | Technology                                          |
| ------------- | --------------------------------------------------- |
| Framework     | TanStack Start                                      |
| Frontend      | React 19, TanStack Router                           |
| Build         | Vite 8                                              |
| Styling       | Tailwind CSS 4, theme variables in `src/styles.css` |
| UI Components | shadcn/ui (Radix UI + Tailwind)                     |
| Toasts        | sonner                                              |
| Icons         | lucide-react                                        |
| Maps          | Leaflet + OpenStreetMap tiles, Overpass API          |
| Language      | TypeScript 6.0 (strict mode)                        |
| Deployment    | Netlify, via `@netlify/vite-plugin-tanstack-start`  |

## Directory Structure

```
src/
├── data/
│   ├── universities.ts   # All 26 public universities: campuses (approx. coords), LMS, library, website
│   └── fixtures.ts       # ALL stubbed content: resources, fallback news, sample events, CampusAI replies
├── lib/
│   ├── companion-store.tsx # Context: selected university/campus + saved resource ids (localStorage)
│   ├── osm-places.ts     # Overpass API client, place categories (campus + nearby), distance helpers
│   ├── news.functions.ts # Server function: Google News RSS → NewsItem[], 15-min in-memory cache, fixture fallback
│   └── use-news.ts       # Client hook that calls getNews after mount; timeAgo helper
├── components/
│   ├── site-header.tsx / site-footer.tsx  # Layout chrome, navItems list, Logo
│   ├── university-picker.tsx # Searchable university dialog + UniBadge
│   ├── osm-map.tsx       # Leaflet map (dynamically imported, client-only)
│   ├── place-explorer.tsx# Map + filterable list used by /maps and /explore
│   ├── page-header.tsx   # PageHeader, CampusSwitcher, PickUniversityPrompt
│   ├── resource-card.tsx, news-items.tsx, event-list.tsx, legal-page.tsx
│   └── ui/               # shadcn/ui primitives
└── routes/
    ├── index.tsx         # Landing page
    ├── dashboard.tsx     # Personalised dashboard
    ├── maps.tsx, study.tsx, news.tsx, explore.tsx, assistant.tsx
    └── terms.tsx, privacy.tsx
public/img/hero-campus.png  # Generated hero illustration (serve via /.netlify/images)
```

## Non-obvious decisions

- **No accounts by design.** University choice and bookmarks live in localStorage (read in
  `useEffect` to avoid hydration mismatches). `ready` in the store signals it has loaded.
- **Leaflet is client-only.** `osm-map.tsx` imports `leaflet` inside `useEffect`; the wrapper uses
  `relative z-0` so Leaflet's z-indexes don't cover dialogs/sheets. Pins are `divIcon`s styled by
  `.sc-pin` in `styles.css` (no image assets).
- **Places are live OSM data** queried from the browser (two Overpass endpoints, session cache).
  Rate limits are expected — the explorer has an error/retry state. PLAN.md milestone 6 moves
  this behind a server cache.
- **News** loads after first paint (not in a route loader) so pages never block on the feed.
- **CampusAI is a demo** (`demoReply` in fixtures). Keep the "not live AI" notice until milestone 4.
- Don't export non-route components from route files — put shared UI in `src/components`.
- Theme tokens include custom `sun`, `clay`, `leaf`, `ink` colours (`bg-sun`, `text-clay`, …).
  Headings use Bricolage Grotesque, body Figtree (Google Fonts link in `__root.tsx`).

## Key Concepts

### File-Based Routing

Route files in `src/routes/` define pages and endpoints:

- `__root.tsx` wraps every page.
- `index.tsx` is `/`.
- `about.tsx` would be `/about`.
- `api.*.ts` files are server API endpoints. See the `tanstack-start-api-routes` skill.

### Theme Variables

Colors and corner radius are CSS variables in `src/styles.css` (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--radius`, and more), with a second set under `.dark`. Tailwind exposes them as classes such as `bg-primary`, `text-muted-foreground`, and `border-border`.

Set these variables for the product before you build any page. In components, use the variable classes instead of raw colors like `bg-white` or `text-gray-600`, so the whole site changes when a variable changes.

### UI Components

Ready-made components are in `src/components/ui/`. Use them before writing your own, and restyle them through the theme variables or their variants. Add more with `npx shadcn add <name>`. Show a toast by calling `toast()` from `sonner`; the container is already mounted in `__root.tsx`. `TooltipProvider` is mounted there too, so `Tooltip` works anywhere without its own provider.

| Need               | Components                                                         |
| ------------------ | ------------------------------------------------------------------ |
| Actions and status | Button, Badge, Progress, Skeleton, Alert, Sonner                   |
| Forms              | Input, Textarea, Label, Checkbox, RadioGroup, Switch, Select, Form |
| Overlays and menus | Dialog, Sheet, Popover, DropdownMenu, Tooltip                      |
| Content and layout | Card, Tabs, Accordion, Separator, Table                            |

Use `Form` with React Hook Form and the Zod resolver. Start from `src/examples/validated-form.tsx`; it isn't mounted or connected to a backend. Its required `onSubmit` callback must reject on failure. See [the form pattern](docs/forms.md) for HTTP submission and error handling.

Use Sheet for a mobile menu and DropdownMenu for short action lists. Give Dialog and Sheet an accessible title and description. Pair Checkbox, RadioGroup, Switch, and inputs with visible labels. Reserve tables for tabular data and wrap them in their provided scroll container.

### Design Choices

Set the product's palette, heading/body fonts, and layout before building its screens. Use an explicit user design when supplied; otherwise choose defaults that fit the product. Keep Basic's placeholder until you replace it with the requested product.

- Set `--font-body` and `--font-heading` in `src/styles.css`. Use `font-display` for headings when the product needs a separate heading font.
- Use `max-w-content` for a page container and `max-w-reading` for long text. Keep consistent horizontal padding, such as `px-4 sm:px-6`, and a small repeated spacing scale, such as `gap-4`, `gap-6`, and `py-12`.
- Keep one main heading per page and a clear heading order. Use muted text for supporting copy, not essential low-contrast labels.
- Preserve focus rings. Give icon-only buttons an accessible name. Ensure actions work with a keyboard and on narrow screens.
- Use short color/opacity transitions. Add `motion-reduce:transition-none` or `motion-reduce:animate-none` when adding motion; don't make essential content depend on animation.
- Provide loading, empty, error, and success states for each data-driven screen. Skeletons should follow the shape of the content they replace.

### Routing and Server Data

Router types are registered in `src/router.tsx`, so use typed `Link` destinations and route parameters. The root route supplies the themed 404 page; the router's default error component supplies the safe retry/home page, including child-route SSR failures. Use `throw notFound()` for absent records; keep unexpected failures on the error path. See [routing conventions](src/routes/README.md).

Start with route loaders and server functions for server data. Validate server-function input with `.validator(...)`, keep secrets on the server, and handle HTTP failures before returning data. See [the data-fetching pattern](docs/data-fetching.md). Add TanStack Query only when client-side caching, mutations, or background refresh are needed.

### Browser Storage

Pages are rendered on the server first, where `window` and `localStorage` don't exist. Read `localStorage` inside `useEffect`, not during render or in a `useState` initializer, or the first render will differ from the server HTML and React will log a hydration error.

## Configuration Files

| File             | Purpose                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `vite.config.ts` | Vite path aliases and Tailwind, Netlify, TanStack Start, React plugins                           |
| `tsconfig.json`  | Strict TypeScript, with the `@/*` alias for `src/*`                                              |
| `netlify.toml`   | Builds with `vite build`, publishes `dist/client`, dev server on port 8888 proxying Vite on 3000 |

## Development Commands

Use Node 22.13+ on the Node 22 line, Node 24, or Node 26+. The installed lint and test tools set this minimum alongside the framework.

```bash
npm run dev        # Start the Vite dev server on port 3000
npm run build      # Production build
npm run typecheck  # Type-check with tsc; the build doesn't
npm run lint       # Check TypeScript and React Hooks rules
npm run format:check # Check formatting
npm run format     # Format project files
npm test           # Run local form, control, and error page tests
npm run preview    # Preview the production build
```

## Conventions

- Components: PascalCase. Utilities and hooks: camelCase. Route files: kebab-case.
- Import from `src` with the `@/` alias.
- TypeScript fails on unused locals and parameters, so remove what you don't use.
- Use React hooks for state.
- Run the dev server or build once to generate route types before type-checking a fresh copy.
- Run build, typecheck, lint, format:check, and tests before reporting completion. Verify changed user flows locally; a passing build doesn't prove an interaction works.
