# Architecture

## Build Shape

Browser-local tool, per `project-brief.md` (confirmed 2026-12-02).

One data type: a **bus route**. The built-in route list is static sample content. The user's saved routes are the data that persists.

## Stack Decision

- Vite (dev server + build)
- React 19 (UI)
- Plain CSS, one global stylesheet (no Tailwind, no CSS framework)
- JavaScript (`.jsx`), no TypeScript
- Browser `localStorage` for persistence
- No backend, no auth, no database, no live API, no API keys

Rationale: this stack is already present in the folder and is the KDBM Lite default. React gives a clean way to render a list, an active route detail panel, and a saved list from the same state.

## Structure Overview

Single page, one column that becomes two columns on wide screens.

Top to bottom:

1. **Header** — app name "Malaysian Bus Tracker", one short line explaining it saves routes in this browser.
2. **Search + filter bar** — a search input and an area `<select>` ("All areas" + one option per area) inside the Routes panel. The list renders in batches with a "Load more" button.
3. **Route list** — the matching routes as cards (name, origin → destination, area tag, price). Selecting one opens the detail panel below.
4. **Active route detail** — shown when a route is selected: stops in order, price, sample timetable (first bus, last bus, frequency), "Open in Google Maps" link, and "Save route" (or "Saved" / "Remove") button.
5. **Saved routes** — list of saved route entries with a Remove button each, plus an empty state when nothing is saved.
6. **Footer** — one short line: prices and stops are sample data, not official operator data.

Note: the detail panel and the saved list may also be combined. The Work Card decides the exact cut; either way it is one page.

## Component Map

| Component | File | Responsibility |
|---|---|---|
| `App` | `src/App.jsx` | Holds state: `activeRouteId`, `savedRouteIds`, `query`, `areaFilter`, `visibleCount`; derives the filtered list; loads/saves storage; renders sections |
| `Header` | `src/components/Header.jsx` | Title + one-line explanation |
| `RouteFilters` | `src/components/RouteFilters.jsx` | Search input + area select; reports changes up |
| `RouteCard` | `src/components/RouteCard.jsx` | One route summary card; click selects it; shows area tag and saved indicator |
| `RouteList` | `src/components/RouteList.jsx` | Maps the visible routes to `RouteCard`; shows the "no matches" message; "Load more" button |
| `RouteDetail` | `src/components/RouteDetail.jsx` | Selected route: stops in order, price, sample timetable, Google Maps link, Save/Remove button |
| `SavedList` | `src/components/SavedList.jsx` | Saved routes, Remove buttons, empty state |
| `Footer` | `src/components/Footer.jsx` | Sample-data disclaimer |

## Data / State Model

### Static route data (read-only, in `src/routes.js`)

```js
{
  id: "kl-pj-01",                 // stable string id, unique slug
  name: "KL Sentral → Petaling Jaya",
  origin: "KL Sentral",
  destination: "Petaling Jaya",
  area: "Petaling Jaya",          // area tag used by the filter
  priceRM: 3.5,                   // number, flat fare
  stops: ["KL Sentral", "..."],   // ordered array of stop names
  schedule: {                     // sample timetable, static
    firstBus: "06:00",
    lastBus: "23:30",
    frequencyMinutes: 20          // typical headway
  }
}
```

- 60+ route objects (target ~64), spread across KL and Selangor areas.
- 6 core fields per item (`id`, `name`, `origin`, `destination`, `area`, `priceRM`) plus `stops` and `schedule`.
- `area` values are drawn from a fixed list exported alongside the routes, so the filter never shows an empty area.
- `schedule` is a small fixed object with three fields: `firstBus`, `lastBus`, `frequencyMinutes`. No live times, no per-departure list.
- All routes are labelled sample data in the UI, and the timetable is labelled "Sample timetable".

### UI state (in `App`)

- `activeRouteId: string | null` — which route is open in detail. Not persisted.
- `savedRouteIds: string[]` — ordered list of saved route ids. Persisted.
- `query: string` — search text. Not persisted. Matched case-insensitively against `name`, `origin`, `destination`, `area`, and `stops`.
- `areaFilter: string` — `"all"` or one area name. Not persisted.
- `visibleCount: number` — how many filtered routes are shown. Not persisted. Starts at 12 and grows by 12 on "Load more".

Derived (not stored): `filteredRoutes` = routes matching `areaFilter` and `query`, in the order they appear in `routes`. `visibleRoutes` = the first `visibleCount` of `filteredRoutes`. Changing `query` or `areaFilter` resets `visibleCount` to 12.

Saved routes store **ids only**, not copies. Route content stays in the static list, so fixing a stop or price updates every saved entry automatically.

## Storage Logic

- `localStorage` key: `kdbm.malaysian-bus-tracker.savedRoutes.v1`
- Value: JSON array of route id strings, for example `["kl-pj-01","pg-gurney-02"]`
- Load: on first render, read the key, `JSON.parse`, validate it is an array, drop any ids that no longer exist in the route list. If parse fails or key is missing, start with `[]`.
- Save: every change to `savedRouteIds` writes the array back.
- Unavailable or blocked `localStorage`: app still works in memory; one small non-blocking notice says saves will not survive refresh.
- No cookies, no session storage, no server sync.

## User Flow

1. Page loads → the first batch of routes is listed; saved list shows what was previously saved (or the empty state).
2. Type in the search box or pick an area → the list narrows to matches and returns to the first batch. If nothing matches, a "No routes match your search" message shows with a "Clear filters" button.
3. Click "Load more" → the next batch of matching routes appears.
4. Click/tap a route card → that route opens in the detail panel with stops, price, sample timetable (first bus, last bus, frequency), and the Google Maps link.
5. Click "Open in Google Maps" → opens a new tab to a Maps search for the route's origin → destination. The app does not use the Maps API.
6. Click "Save route" → id added to `savedRouteIds`, written to `localStorage`, button changes to "Saved / Remove", the route appears in the saved list.
7. Click "Remove" (in detail or saved list) → id removed from `savedRouteIds`, storage updated, empty state returns if the list becomes empty.
8. Refresh the page → saved list is unchanged (search and filter reset, which is intended).

## File Expectations

Planning-only status: these are planned, not created yet.

```text
index.html
vite.config.js
package.json
project-brief.md
architecture.md
design.md
build-blueprint.md
build-status.md
work-cards/*.md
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

The old portfolio files (`src/siteContent.js`, `src/components/Hero.jsx`, `src/components/ProjectCard.jsx`, `src/components/ProjectSection.jsx`) are leftovers from the ignored project. Their replacement or removal is a Build-phase decision, recorded in the relevant Work Card — not done during planning.

## Constraints

- One data type only: a bus route.
- No more than 6 core fields per route item (`id`, `name`, `origin`, `destination`, `area`, `priceRM`), plus an ordered `stops` array and a small `schedule` object (first bus, last bus, frequency).
- 60+ sample routes, clearly labelled sample.
- Search matches name, origin, destination, area, and stops only — no fuzzy ranking, no relevance score, no sort control.
- Paging is a simple "Load more" batch counter. No infinite scroll, no pagination numbers.
- Timetable values are static sample values. No live departure times, countdown, "next bus", or schedule feed.
- Google Maps is a **link only** (`https://www.google.com/maps/search/?api=1&query=<origin>+to+<destination>` style search URL, URL-encoded). No embed, no Iframe API, no key.
- Mobile-first: single column below ~720px, tap targets at least 44px.
- Accessible basics: real `<button>` elements, visible focus, labelled links that open in a new tab, price announced in text (e.g. "RM 3.50").
- All prices in Ringgit (RM), formatted to two decimals.
- No invented official data: label everything as sample.

## Technical Non-Goals

- No backend or server of any kind.
- No login, signup, or user accounts.
- No database or cloud storage.
- No payments or ticket purchase.
- No Google Maps API, key, embedded map, or live routing.
- No live bus positions, live fares, live departure times, or real-time data feeds.
- No search suggestions, fuzzy search, sorting controls, or server-side search for v1.
- No infinite scroll or URL-based pagination.
- No uploads, admin screens, or multi-user sync.
- No multiple data tables (e.g. routes + timetables + tickets).

## Verification Notes

Build-phase checks for this architecture:

1. `npm run dev` starts and the page renders at `http://localhost:5173`.
2. 60+ routes exist in `routes.js`, each with unique `id`, `area`, stops, and schedule.
3. First batch renders and "Load more" reveals the next batch.
4. Search narrows by name/origin/destination/stop text; area filter narrows by `area`; combining both works.
5. No-match state shows "No routes match your search" with a "Clear filters" action.
6. Selecting a route shows its detail, including the sample timetable (first bus, last bus, frequency), labelled as sample.
4. The Google Maps link opens a new tab to Maps and does not require a key.
5. Saving a route adds it to the saved list and changes the button state.
6. Removing it removes it from the saved list and storage.
7. **Refresh proof**: save a route, hard-refresh the browser, confirm it is still saved. Check the key `kdbm.malaysian-bus-tracker.savedRoutes.v1` in DevTools → Application → Local Storage.
8. **Empty state**: with no saved routes, the saved area shows a clear message.
9. **Mobile check**: at a narrow viewport (~375px), one column, no horizontal scroll, tap targets at least 44px.
10. Malformed storage: set the key to `not-json` in DevTools, reload, and confirm the app does not crash and starts with an empty saved list.
11. Saved ids that no longer exist in `routes` are dropped on load (simulate by adding a fake id to storage).
12. `npm run build` succeeds.
