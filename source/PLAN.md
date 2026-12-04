# Student Companion — Product roadmap

Student Companion brings campus maps, study resources, education news, nearby places and a
student assistant together for South African university students — free and without
registration. The roadmap is split into small, self-contained milestones.

## ✅ Milestone 1 — Product surface (live)

- Landing page with university selection for all 26 public universities.
- Personalised dashboard: campus map, today’s news, saved resources, upcoming events, NSFAS shortcut.
- **Campus maps** — libraries, lecture venues, residences, food, health, sport and ATMs, loaded live
  from OpenStreetMap (Overpass API) around each campus, with multi-campus switching.
- **Study hub** — university-specific essentials (learning platform, library, past papers, financial
  aid, academic calendar) plus national funding, research and wellbeing links. Bookmarks saved on-device.
- **Daily news** — live headlines from Google News RSS (server function, 15-minute cache) with
  evergreen official-source guides as a fallback.
- **Explore nearby** — restaurants, shopping, transport, gyms and entertainment within ~2.5 km, plus
  sample student events.
- **CampusAI preview** — demo chat with keyword-matched replies; clearly labelled as not live AI.
- Terms of Use and Privacy Policy (POPIA-aware), independence disclaimer throughout.

Stubbed content lives in `src/data/fixtures.ts` (resources, fallback news, sample events, demo replies).

## Milestone 2 — Verified resource directory

- Move resources from `src/data/fixtures.ts` into Netlify Database (resources, universities, campuses).
- Replace “site search” links with verified deep links per university (past-paper pages, LMS login
  URLs, financial aid pages); add a `lastVerified` date shown on each card.
- Simple protected admin screen for curating and reporting broken links.

## Milestone 3 — Real student events & opportunities

- Event and opportunity submission form (Netlify Forms) for societies, SRCs and campus offices.
- Moderation queue; approved events stored in Netlify Database and shown per university.
- Opportunity types: bursaries with closing dates, internships, vac work, competitions.

## Milestone 4 — Live CampusAI

- Connect the chat to a model through Netlify AI Gateway via a server route.
- Ground answers in the resource directory (and university selection) so replies cite real links.
- Safety: wellbeing/crisis routing to helplines, no personal data retention, rate limiting.

## Milestone 5 — Smarter news

- Scheduled function to ingest official newsroom feeds (universities, NSFAS, DHET) alongside
  publisher headlines; store in the database for per-university filtering and history.
- Deadline highlights (NSFAS application/appeal windows, registration dates).

## Milestone 6 — Map reliability & detail

- Server-side cache for Overpass results (Netlify Blobs) to cut load and survive rate limits.
- Tile provider suitable for production traffic in line with the OpenStreetMap tile usage policy.
- Curated campus overlays: building codes for lecture venues, entrances, shuttle routes.

## Milestone 7 — Optional sync

- Optional sign-in (Netlify Identity) to sync saved resources across devices. Registration stays
  optional — everything keeps working without it.

## Milestone 8 — Reach

- Installable PWA with offline Study hub and data-light mode.
- Languages: isiZulu, isiXhosa, Afrikaans, Sesotho and more.
- Expand to TVET colleges and private higher-education institutions.
