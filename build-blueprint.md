# Build Blueprint

## Source Files

- `project-brief.md` (2026-12-02)
- `architecture.md` (2026-12-02)
- `design.md` (2026-12-02)
- `build-status.md` (current state)

## Project Identity

- **Name:** Malaysian Bus Tracker (working name)
- **One-liner:** A one-page bus route saver for Malaysia — browse four sample routes, see stops and price, open the route in Google Maps, and save the routes you will use again.
- **Owner:** Amirul Wong ("IKHWAN WONG" on this machine)
- **Shape:** Browser-local tool

## Build Shape

Browser-local tool.

Clue: the main action is saving a route that must survive a page refresh in the same browser. Viewing stops and prices is supporting information on the same single bus-route list.

Shape guardrails in force (required):

- one data type or list only (a bus route);
- add one real sample item (the four sample routes are real data in `src/routes.js`);
- update, mark, or edit an item (saving marks a route as saved; that is the "mark" step);
- delete an item (remove a saved route);
- save with browser `localStorage`;
- refresh and prove the saved item remains in the same browser;
- empty-state and mobile checks.

Forbidden in this build without explicit trainer approval: backend, auth/login, database, payments, live APIs, API keys, multiple data tables, uploads, admin systems, multi-user sync.

## Version-One Promise

In v1, on one page, any visitor can:

1. see the sample routes, each with name, origin → destination, area, and price;
2. search and filter a 60+ route list by text and area;
3. open a route to see its stops in order, its sample timetable (first bus, last bus, frequency), its price, and a link that opens the route in Google Maps;
3. save a route, and remove it later;
4. refresh the browser and still find their saved routes;
5. use the page comfortably on a phone, with a clear empty state when nothing is saved.

Nothing in v1 requires login, a server, a database, a payment, or a secret key.

## Scope Lock

### Now

- One page, single column stacked to two columns on wide screens.
- Fixed list of 60+ sample KL/Selangor routes in `src/routes.js`, each with an `area` tag.
- Search box (name, origin, destination, area, stops) and an area filter.
- Batched list with "Load more" (12 at a time) and a no-match state with "Clear filters".
- Route detail panel with ordered stops, price, sample timetable block (first bus, last bus, frequency), and "Open in Google Maps" link-out (a normal new-tab link, no API).
- Save route / remove saved route, persisted in `localStorage` at key `kdbm.malaysian-bus-tracker.savedRoutes.v1`.
- Saved routes panel with count and empty state.
- Sample-data notice strip and footer.
- Refresh persistence proof.
- Mobile and accessibility checks.
- Build succeeds (`npm run build`) and the app runs at `http://localhost:5173`.
- Publish to GitHub and Vercel; record the live URL.

### Later (not in v1)

- Real-time bus positions, live fare feeds, live departure times, or official operator data.
- Every real operator route across KL/Selangor (needs an official feed/API).
- Search suggestions, fuzzy ranking, sorting controls, URL pagination, infinite scroll.
- More data types (timetables, tickets, stops as a second table).
- User accounts and multi-device sync.
- Embedded interactive map.

### Never (in v1)

- Login or accounts.
- Payments or ticket purchase.
- Backend or database.
- Live APIs or API keys of any kind (including Google Maps APIs).
- Embedded map, map SDK, or map iframe.
- Uploads, admin screens, multi-user sync.
- Fake logos, fake testimonials, fake ridership stats, or invented official claims.
- "Lorem ipsum" or generic AI marketing filler in the UI.

## Architecture Summary

- **Stack:** Vite + React 19 + plain CSS, JavaScript (`.jsx`). No Tailwind, no TypeScript.
- **Page:** `src/App.jsx` renders Header → Sample notice → Route list → Route detail → Saved routes → Footer, max width ~960px.
- **Components:** `Header`, `RouteFilters`, `RouteList`, `RouteCard`, `RouteDetail`, `SavedList`, `Footer`.
- **Data:** `src/routes.js` exports an array of 60+ route objects `{ id, name, origin, destination, area, priceRM, stops[], schedule }` and the area list.
- **State in `App`:** `activeRouteId` (not persisted), `savedRouteIds` (persisted, ordered array of ids), `query`, `areaFilter`, `visibleCount` (none persisted).
- **Styles:** one global stylesheet `src/styles/global.css`.

## Data / State / Storage Rules

**Route object shape**

| Field | Type | Example |
|---|---|---|
| `id` | string, stable | `"kls-pj"` |
| `name` | string | `"KL Sentral → Petaling Jaya"` |
| `origin` | string | `"KL Sentral"` |
| `destination` | string | `"Petaling Jaya"` |
| `area` | string, from the exported area list | `"Petaling Jaya"` |
| `priceRM` | number | `3.5` |
| `stops` | ordered string array | `["KL Sentral", "..."]` |
| `schedule` | object | `{ firstBus: "06:00", lastBus: "23:30", frequencyMinutes: 20 }` |

**The sample route set (v1)**

- Target ~64 routes (minimum 60), spread across `Kuala Lumpur`, `Petaling Jaya`, `Klang`, `Shah Alam`, `Subang Jaya`, `Puchong`, `Putrajaya`, `Cyberjaya`, `Kajang`, `Ampang`, `Gombak`, `Cheras`, `Sentul`, `Kepong`, and similar KL/Selangor areas.
- Ids are unique slugs such as `kls-pj-01`, `klang-bt-03`.
- Export `areas` (sorted unique area names) next to `routes` for the filter options.
- Default sort is the array order; group routes by area in the file so the data stays maintainable.

Stops and prices are **illustrative sample values** (4–6 ordered stops per route, prices roughly RM 1.00–6.00). They must be labelled sample data in the UI. They must not be presented as official operator data.

**Sample timetable rule**

- Each route also carries `schedule: { firstBus, lastBus, frequencyMinutes }` — three static values only.
- Displayed in the detail panel as "Sample timetable: first bus 06:00 · last bus 23:30 · about every 20 minutes".
- Labelled "Sample timetable". No live departures, no "next bus in N minutes", no countdown, no schedule feed, no operator claim.
- These are hand-written sample values chosen for realism, not real published timetables.

**Storage**

- Key: `kdbm.malaysian-bus-tracker.savedRoutes.v1`
- Value: JSON string of an array of route id strings, e.g. `["kls-pj","klcc-bb"]`
- Load on first render: if the key is missing or parse fails or the value is not an array, start with `[]`. Filter out ids that are not in `routes`.
- Write after every change to `savedRouteIds`.
- If `localStorage` is unavailable (throws), keep working in memory and show one small non-blocking notice; never crash.
- No cookies, no `sessionStorage`, no server.

**Filtering and paging rule**

- `query` matched case-insensitively against `name`, `origin`, `destination`, `area`, and joined `stops`.
- `areaFilter` is `"all"` or an exact `area` value.
- Result order stays the `routes` array order. No sorting UI.
- `visibleCount` starts at 12 and grows by 12 per "Load more". Changing `query` or `areaFilter` resets it to 12.
- No matches → show "No routes match your search." plus a "Clear filters" button that resets `query` to `""` and `areaFilter` to `"all"`.

**Persistence rule:** saved entries store **ids only**. Route text, stops, and prices always come from `src/routes.js`, so edits appear everywhere automatically.

## Design Direction Summary

**Inspiration:** `getdesign.md` was not used; fallback **"Calm productivity app"** chosen by the learner, then steered toward an **official / trustworthy transit-info mood**.

**Borrow:**

- tidy stacked panels (route list, detail, saved routes) in separate bordered blocks;
- generous spacing (24–40px between sections, 16–20px inside cards);
- muted, low-noise palette with a single accent used for meaning;
- plain system sans with hierarchy from weight and size only;
- quiet cards with 1px border and very soft shadow, 8px radius;
- clear compact buttons with an obvious saved state.

**Do not copy:**

- no transit-operator company logos, liveries, or brand colours;
- no copied route descriptions or marketing copy from any transit site;
- no testimonials, ridership numbers, or "trusted by N riders" claims;
- no official bus/stop photos or people;
- no specific site's hero/menu structure that would make this look like a clone.

**Palette:** page `#F7F7F4`; surface `#FFFFFF`; text `#16202A`; muted `#57646F`; border `#E1E5E8`; accent `#1D4F91` (hover `#163C6E`); saved tint `#EAF1F8`; sample-notice strip `#FDF6E3` / `#7A5C00`.

**Type:** one `<h1>` (28px mobile / 32px desktop); `<h2>` 18–20px; body 16px; small 13–14px; weights 400 and 600 only; line-height 1.5 body.

**Primary action:** Save route (only accent-filled button on the page). Saved state becomes an outline "Saved · Remove".

**Banned visually:** gradients, gradient blobs, glassmorphism, glow, blur, emoji decoration, generic AI filler copy, crowded cards.

## Implementation Rules

1. Plain CSS in one global file. No CSS framework, no CSS-in-JS library, no component library.
2. Semantic HTML first: `<button>` for actions, `<a>` for links, `<ol>/<li>` for stops, `<h1>` then `<h2>`s.
3. Every interactive element is at least 44px tall on mobile.
4. Visible focus ring (`2px #1D4F91` outline, `2px` offset) on cards, buttons, and links.
5. Saved state changes both colour and label text — never colour alone.
6. Google Maps link is a plain `<a href="https://www.google.com/maps/search/?api=1&query=...">` with `target="_blank"` and `rel="noopener noreferrer"`; URL built from the route's origin and destination with `encodeURIComponent`. No API, no key, no iframe, no embedded map.
7. Prices rendered as `RM 0.00` (two decimals) via a small helper, e.g. `formatRM(priceRM)`.
8. Timetable shown in text form (e.g. `06:00`, `23:30`, "about every 20 minutes"). Static sample values only — never computed from the current clock.
9. Route ids are stable and hand-written in `src/routes.js`; do not generate random ids at runtime.
10. Search/filter/paging are computed in `App` from the static array — no memoisation libraries, no debounce library (a plain `useState` per keystroke over 64 items is fine).
11. Keep components small and single-purpose; no premature abstraction, no state library.
12. No React Router, no data-fetching library, no animation library.
13. No network calls in v1.
14. No secrets, keys, or environment variables.
15. Motion limited to colour/opacity transitions ≤150ms and `prefers-reduced-motion` respected.

## File and Folder Expectations

Planned layout (Build phase creates these; planning creates none of them):

```text
index.html
vite.config.js
package.json
src/
  main.jsx
  App.jsx
  routes.js
  styles/global.css
  components/
    Header.jsx
    RouteFilters.jsx
    RouteList.jsx
    RouteCard.jsx
    RouteDetail.jsx
    SavedList.jsx
    Footer.jsx
```

To be replaced or removed during Build (leftovers from the ignored portfolio project, decided inside the relevant Work Card):

- `src/siteContent.js`
- `src/components/Hero.jsx`
- `src/components/ProjectCard.jsx`
- `src/components/ProjectSection.jsx`

`node_modules/` and `package-lock.json` exist from the previous run and may be reused. Reuse the known install workarounds if an install stalls:

- registry: `--registry=https://registry.npmmirror.com --cache .npm-cache`
- esbuild install script: `npm install-scripts approve esbuild`

Planning files that must never be overwritten by Build work: `project-brief.md`, `architecture.md`, `design.md`, `build-blueprint.md`, `build-status.md`, `work-cards/*.md`.

Route set expansion (2026-12-02): cards 02–03 are already built on a 4-route list. Card 02A expands `routes.js` to 60+ routes; Card 04A adds search, area filter, "Load more", and the no-match state before saving is wired in card 04. The later cards stay as numbered.

## Work Card Plan

Nine small cards. One card per Build turn; learner confirms before the next.

| # | Card | Goal | Learner-visible result | Status |
|---|---|---|---|---|
| 01 | Project skeleton | Confirm Vite + React app renders, remove the old portfolio leftovers, create `src/routes.js` and empty section components | A page with the app name and the sample-notice strip | done |
| 02 | Route list | Render the sample routes as cards with name, origin → destination, price | You can see route cards | done |
| 03 | Route detail + timetable + Maps link | Selecting a card shows stops in order, price, sample timetable, and the Google Maps link-out | You can open a route and check its stops, sample times, price, and map link | done, awaiting learner check |
| 02A | Expand route data | Grow `routes.js` to 60+ KL/Selangor sample routes with `area`, export the area list | The list is long; `routes.js` holds the full set | planned |
| 04A | Search, area filter, Load more | Add `RouteFilters`, filtering, batching, match count, no-match state | You can search and filter the 60+ routes | planned |
| 04 | Save, remove, storage | Save/remove buttons, `localStorage` persistence, saved panel with count and empty state | You can save a route, refresh, and still see it | planned |
| 05 | Design pass, mobile, a11y | Apply palette and type rules, responsive stacking, focus states, tap targets | It looks like the design brief and works on a phone | planned |
| 06 | Review mirror and ship | Run the review checklist, fix the smallest useful thing, push to GitHub, deploy to Vercel | A live URL you can share | planned |

Every card ends with verification steps and an update to `build-status.md`. No card starts until the learner says `Start Work Card NN`.

## Review Mirror

Run after Work Card 06's implementation, before deploy:

1. **Spec check** — does the page do exactly the five promises in Version-One Promise, and nothing more?
2. **Shape check** — one data type, 60+ routes, ids in storage, no backend, no API, no key.
3. **Search/filter check** — text search, area filter, combined filters, "Load more", and the no-match state all work.
3. **Refresh proof** — save one route, hard refresh, still saved. Clear storage, refresh, empty state appears.
4. **Bad-data check** — set the storage key to `not-json`, refresh, app loads with an empty list (no crash).
5. **Mobile check** — 375px and 320px: one column, no horizontal scroll, 44px tap targets.
6. **Accessibility check** — one `<h1>`, `<h2>` per section, keyboard-only path from route card → detail → save → remove, visible focus, links labelled.
7. **Honesty check** — everything labelled sample, including the timetable; no live/real-time wording; no fake logos, stats, testimonials, or official claims.
8. **Anti-slop check** — no gradients, glass, glow, emoji, or filler copy; one accent-filled button.
9. **Build check** — `npm run build` succeeds with no errors.

Fix only the single smallest useful problem found. Record it in `build-status.md`.

## Proof Ladder

1. **Local render** — `npm run dev` opens the page at `http://localhost:5173`.
2. **Data proof** — 60+ routes present; batched list; stops, price, sample timetable on detail.
3. **Action proof** — save and remove work; button state changes.
4. **Persistence proof** — refresh keeps saved routes (screenshot or DevTools Local Storage view).
5. **Empty-state proof** — with nothing saved the empty state shows.
6. **Mobile proof** — narrow viewport screenshot at ~375px.
7. **Build proof** — `npm run build` completes.
8. **Repo proof** — GitHub repo URL with the project pushed.
9. **Live proof** — Vercel URL that loads the app in a fresh browser.

## 60-Second Explanation Template

> "This is the Malaysian Bus Tracker. It's one page. It has over sixty sample bus routes across Kuala Lumpur and Selangor. You can search by route or stop name, or filter by area. Tap a route and you see every stop in order, a sample timetable with the first bus, last bus, and how often it runs, the price in ringgit, and a link that opens the route in Google Maps. If you use a route often, you tap Save. It stays saved in your browser, even after you refresh or close the tab. There's no login, no server, and nothing to install — the stops, prices, and times are clearly labelled as samples. It's built with Vite and React, and it's live on Vercel."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, `design.md`, and the current work card **before** editing anything.
- Implement only the current work card.
- Do not jump ahead to later cards.
- Stop after verification and wait for the learner.
- Update `build-status.md` after each work card (phase log, completed cards, next instruction).
- Do not add backend, auth, database, or API unless this blueprint explicitly allows it — and it does not allow any of them.
- Do not add secrets, keys, or environment variables to code.
- Do not invent claims, testimonials, logos, or real numbers.
- Apply the browser-local tool guardrails: one data type, a real sample data set, mark/update an item, delete an item, `localStorage` save, refresh proof, empty-state and mobile checks.
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping.
- Work Cards 01–03 are complete. Next in sequence is Work Card 02A, then 04A, 04, 05, 06. Do not implement anything until the learner says `Start Work Card NN`.
