# Build Status

## Project

- Name: TrackYourBusMY (visible name; was "Malaysian Bus Tracker")
- Build shape: Browser-local tool
- Shape confirmation: Confirmed (2026-12-02)
- Current KDBM Lite stage: Shipped
- Current phase: Shipped
- Current work card: none � Work Card 07 complete, project shipped

## Project history

- The earlier "Amirul Wong Portfolio" project (2026-12-01) is **ignored** by learner decision on 2026-12-02. Its planning files were overwritten by this new project's files. The old `src/` code and `node_modules/` remain on disk untouched and will be replaced during the Build phase when a Work Card says so.

## Completed planning files

- [x] `project-brief.md` (2026-12-02)
- [x] `architecture.md` (2026-12-02)
- [x] `design.md` (2026-12-02)
- [x] `build-blueprint.md` (2026-12-02)
- [x] Work cards 01–07 generated (2026-12-02)

## Completed work cards

- [x] `work-cards/00-setup-gate.md` — Run 2 passed 2026-12-02
- [x] `work-cards/01-project-skeleton.md` — implemented and learner-confirmed 2026-12-02
- [x] `work-cards/02-static-layout.md` — implemented and learner-confirmed 2026-12-02
- [x] `work-cards/03-view-route-detail.md` — implemented and learner-confirmed 2026-12-02 (checked with 04A)
- [x] `work-cards/02a-expand-route-data.md` — implemented and learner-confirmed 2026-12-02
- [x] `work-cards/04a-search-filter-paging.md` — implemented and learner-confirmed 2026-12-02
- [x] `work-cards/04-save-and-storage.md` — implemented and learner-confirmed 2026-12-02
- [x] `work-cards/05-design-pass-mobile-a11y.md` — implemented and learner-confirmed 2026-12-02
- [x] `work-cards/06-review-and-fix.md` � implemented and learner-confirmed 2026-12-02
- [x] `work-cards/07-github-vercel-proof.md` � implemented and learner-confirmed 2026-12-03

## Work card queue

- [x] 01 Project Skeleton — complete, learner-confirmed
- [x] 02 Route List — complete, learner-confirmed
- [x] 03 Route Detail + Timetable + Maps Link — complete, learner-confirmed
- [x] 02A Expand Route Data (60+) — complete, learner-confirmed
- [x] 04A Search, Area Filter, Load More — complete, learner-confirmed
- [x] 04 Save, Remove, localStorage — complete, learner-confirmed
- [x] 05 Design Pass, Mobile, Accessibility — complete, learner-confirmed
- [x] 06 Review and Fix � complete, learner-confirmed
- [x] 07 GitHub and Vercel Proof � complete, learner-confirmed (2026-12-03)

## Shipped proof

- GitHub: https://github.com/wongamirul90-glitch/TrackYourBusMY
- Live: https://trackyourbusmy.vercel.app

Browser-local proof coverage across the set: view data (02), mark/update interaction (03), delete (04), save + refresh persistence (04), empty state (04), design/mobile (05), full re-proof (06), live deploy proof (07).

## Blockers

- None

## Decisions made

- Project: Malaysian Bus Tracker, new project (portfolio project ignored)
- Build shape: Browser-local tool (confirmed 2026-12-02)
- Data: fixed built-in list of ~4 sample Malaysian bus routes (stops, price)
- Main actions: browse routes → see stops + price → save route → delete saved route
- Map: Google Maps **link-out only** (normal link, new tab). No API, key, embedded map, or backend.
- Persistence: browser `localStorage`
- Target users: everyday Malaysian bus riders; secondary tourists/occasional riders
- Proof target: localhost working page + refresh proof + Vercel deploy after GitHub push
- Stack: Vite + React 19 + plain CSS, JavaScript (decided 2026-12-02)
- Structure: one page — Header → Route list → Route detail → Saved routes → Footer
- Data model: static `src/routes.js`, ~4 routes with id, name, origin, destination, priceRM, stops
- Timetable: static sample `schedule` per route (`firstBus`, `lastBus`, `frequencyMinutes`), labelled "Sample timetable"; no live times
- Storage: `localStorage` key `kdbm.malaysian-bus-tracker.savedRoutes.v1`, JSON array of route ids
- UI state: `activeRouteId` (not persisted), `savedRouteIds` (persisted)
- Design: fallback "Calm productivity app" adjusted to an official/trustworthy transit-info mood
- Palette: page #F7F7F4, surface #FFFFFF, text #16202A, muted #57646F, border #E1E5E8, accent #1D4F91
- Typography: system sans, 400/600 only, one h1
- Layout: single page max ~960px; route cards stacked, 2 columns at ≥900px
- Mobile: single column below 720px, 44px minimum tap targets
- Visual bans: gradients, glassmorphism, glow, emoji, fake logos/stats/testimonials
- Sample routes (learner choice, Klang Valley + JB mix): KL Sentral→Petaling Jaya, KL Sentral→Mid Valley, KLCC→Bukit Bintang, JB Sentral→Larkin
- Work card plan: 01 skeleton, 02 route list, 03 detail + timetable + Maps link, 02A expand to 60+ routes, 04A search + area filter + load more, 04 save/remove/storage, 05 design pass + mobile + a11y, 06 review + ship
- API decision (2026-12-02): no API and no backend. Learner rule "if it needs payment, we don't do it". Google Maps stays a keyless link-out; timetable stays static sample data. Maps API would need a Google Cloud billing account/credit card.

## Last verified state

- Coding workspace: verified 2026-12-02
- File read/write access: verified 2026-12-02
- Terminal access: verified 2026-12-02
- Node: v26.14.0
- npm: 11.21.3
- Git: 2.56.1.windows.1
- Git identity: Amirul Wong / wongamirul90@gmail.com
- KrackedDevs, GitHub, Vercel: learner confirmed ready 2026-12-02
- Git repo: initialised 2026-12-02, branch `main`, first commit `181c103 build: complete kdbm lite project` (50 tracked files; `node_modules/`, `dist/`, `.npm-cache/` ignored)
- Localhost: `http://localhost:5173` (Vite v7.3.8), verified 2026-12-02 (Work Card 01)
- Build: `npm run build` succeeded 2026-12-02 (38 modules, `dist/` produced)
- Remote: `https://github.com/wongamirul90-glitch/TrackYourBusMY.git`
- GitHub push: done 2026-12-03 — `main` at `06b4ad0`; repo live, working tree clean
- Deploy: Vercel https://trackyourbusmy.vercel.app � live, HTTP 200 (2026-12-03)

## Environment note

- Previous run (2026-12-01): `npm install` against `registry.npmjs.org` timed out on this network; workaround was `--registry=https://registry.npmmirror.com --cache .npm-cache`.
- Previous run: esbuild postinstall was blocked by npm install-scripts policy; approved with `npm install-scripts approve esbuild`.
- Reuse these workarounds if installs stall during Build.

## Phase log

- 2026-12-02 — New project declared; portfolio project ignored
- 2026-12-02 — Setup Gate Run 2: PASSED
- 2026-12-02 — Project Brief: build shape inferred (browser-local tool) and confirmed; saved to `project-brief.md`
- 2026-12-02 — Architecture: Vite + React + plain CSS, id-based `localStorage` storage, 10 verification checks; saved to `architecture.md`
- 2026-12-02 — Design: fallback calm-productivity direction with official/trustworthy mood, warm-neutral + transit-blue palette; saved to `design.md`
- 2026-12-02 — Build Blueprint: scope lock, data/storage rules, palette, 6-card plan, review mirror, proof ladder; saved to `build-blueprint.md`
- 2026-12-02 — Scope update: added static sample timetable (firstBus/lastBus/frequencyMinutes) to routes; Maps confirmed as keyless link-out; brief, architecture, design, and blueprint updated
- 2026-12-02 — API decision: no API/backend/payment. Learner inspected what APIs do and chose payment-free v1
- 2026-12-02 — Work Cards: replaced portfolio cards with bus tracker cards 01–07; planning complete; stopped before implementation
- 2026-12-02 — Work Card 01 Project Skeleton: implemented (routes data, header, footer, shell, base CSS), build and dev server verified
- 2026-12-02 — Work Card 01: learner-confirmed complete
- 2026-12-02 — Work Card 02 Route List: `RouteList.jsx` + `RouteCard.jsx`, four cards with name/path/price, responsive grid
- 2026-12-02 — Work Card 02: learner-confirmed complete
- 2026-12-02 — Work Card 03 Route Detail: selectable cards, stops list, sample timetable, Google Maps link-out

- 2026-12-02 — Scope expansion: 60+ sample KL/Selangor routes with search, area filter, and "Load more"; brief, architecture, design, blueprint updated; Work Cards 02A and 04A added

- 2026-12-02 — Work Card 04A Search/Filter/Paging: `RouteFilters.jsx`, filtered + batched list, match count, no-match state with Clear filters, area tags
- 2026-12-02 — Work Card 02A Expand route data: 65 routes across 12 areas, `areas` export (data script verified)
- 2026-12-02 — Work Cards 02A, 03, 04A: learner-confirmed complete
- 2026-12-02 — Work Card 04 Save/Remove/storage: `storage.js` helpers, save toggle, Saved chip, SavedList with Remove, empty state, storage-unavailable notice
- 2026-12-02 — Work Card 04: learner-confirmed complete
- 2026-12-02 — Work Card 05 Design pass: CSS restructured, fixed rules accidentally nested in a media query, unified focus ring, layout-stable active card, 2-up filter bar and card grid breakpoints
- 2026-12-02 — Work Card 05: learner-confirmed complete
- 2026-12-02 — Work Card 06 Review Mirror: PASS; fixed missing live region for filter/save announcements; full browser-local proof re-run

## Settled (important honesty note)

- 2026-12-02 — **The routes, stops, prices, and timetables in this app are sample data written by hand. They are not official bus routes and Google Maps does not know about them.** The Maps link only hands `origin`/`destination` to Google; Google then plans its own transit directions from its own data. Because the stop names are made up, Google may not resolve some of them. This is expected behaviour, not a bug, and not "Google not updated yet".
- 2026-12-02 — Maps link switched to explicit **transit directions**: `https://www.google.com/maps/dir/?api=1&origin=…&destination=…&travelmode=transit`, labelled "Bus directions in Google Maps".

- 2026-12-02 — Follow-up: saved-route rows are now buttons that open that route in the detail panel (marks it active) and scroll to it; card layout hardened; Maps link switched to transit directions

- 2026-12-02 — Clarified Maps-link expectation: link relabelled "Start and end in Google Maps", with a note under the stops that Google shows its own path/stops. Middle stops cannot appear in Google without the Directions API (key + billing), which is out of scope.

- 2026-12-02 — Background motif added (learner request): inline-SVG bus glyph, two squiggly route lines, three KL road signs (KL Sentral, Kajang, Ampang); 7% accent opacity, fixed behind panels, hidden below 900px, `aria-hidden` + `pointer-events: none`; `design.md` updated with a Background Motif section that narrows the old no-decoration rule.

- 2026-12-02 — Background motif v2 (learner request): added two map pins (8 elements total), 9% opacity, drop shadows, staggered 9–14s bob/rotate animations; animations disabled under `prefers-reduced-motion`; still hidden below 900px; `design.md` Background Motif section updated.

- 2026-12-02 — Background motif v3: added 6 small generic invented icons (bus badge, clock, route arc, grid, chart, crosshair) at scale 0.65–0.9, each with its own float timing; design.md motif cap raised to 14 elements.

## Route data pipeline (2026-12-03)

- `data/routes.csv` is now the single source of truth for route data (BOM'd UTF-8, CRLF, stops separated by `|`).
- `npm run routes:import` (`scripts/import-routes.mjs`) regenerates `src/routes.js` from the CSV and validates: required columns, numeric fare/frequency, unique ids, at least 2 stops, first/last bus present.
- `src/routes.js` is generated � do not hand-edit.
- Each route carries `verified`. Sample routes show a "Sample" chip on the card, "Sample route" in the detail meta, and "Sample timetable"; verified routes drop those labels.
- How-to is in `data/README.md`.
- Import tested: 1 verified row imports correctly; bad fare, duplicate id and missing columns are rejected with clear messages.

## Endpoint labelling (2026-12-03)

- Learner found bare place names ambiguous ("Ampang -> KLCC" does not say which Ampang or which end of KLCC).
- Added a specific start and end point to every route: the first and last entry of each route's `stops` list, e.g. `Ampang Point Bus Terminal` ... `Suria KLCC Bus Stop`.
- `scripts/label-endpoints.mjs` applied the mapping once to `data/routes.csv`; the CSV remains the source of truth and the import regenerates `src/routes.js`.
- UI: each card now shows a "Starts" and "Ends" line; the detail panel shows a "Starts at / Ends at" block; card `aria-label` includes both points.
- Verified: 65 routes, 0 missing endpoints, 0 adjacent duplicates; `npm run build` OK.
- Note: these specific points are still part of the labelled sample data, not verified operator information.

## Open questions

- 2026-12-03: Shipped. GitHub push done; live on Vercel. Remaining ideas (not requested): real operator route data, unit tests, custom domain.
- 2026-12-02: learner reported cards whose route looked missing. Likely cause: long names squeezed by the area/saved tag into a narrow flex column. Card layout changed so the name takes its own full-width row above the tags. Confirm with the learner; if different cards misbehave, a text description is needed because this model cannot read screenshots.
- Note: learner cannot share screenshots with this model (no image input); rely on text descriptions.

## Next instruction for AI

The project is shipped. `main` is up to date with GitHub and Vercel auto-deploys from it.

- Do not start new work or change features without the learner asking.
- Any new change should be a normal edit ? `npm run build` ? commit ? push; Vercel will redeploy.
