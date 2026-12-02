# Project Brief

## Project Identity

- Name: Malaysian Bus Tracker (working name)
- Type: Browser-local route saver built on a fixed, larger sample list of Malaysian bus routes
- Version: v1, single page

## One-Sentence Concept

A single-page bus tracker for Malaysia that lets a rider browse a fixed sample list of 60+ KL and Selangor bus routes, search and filter them by area, see where each one goes and what it costs, save the ones they will use again, and open the route in Google Maps — with saved routes still there after a refresh in the same browser.

## Target User

- Primary: everyday Malaysian bus riders who use the same handful of routes.
- Secondary: tourists or occasional riders who want a quick reference for a few key routes and prices before a trip.

## User Goal

A visitor can, without signing up:

1. see the list of sample routes, each with its stops in order, a sample timetable, and its price;
2. narrow the list with a search box and an area filter (e.g. Kuala Lumpur, Selangor, Klang, Putrajaya);
3. open a route in Google Maps with one tap/click to check the actual path;
4. save a route so it is easy to find next time, and remove it when no longer needed;
5. come back later, refresh the page, and still find their saved routes.

## Build Shape

Browser-local tool.

Clue: the main action is saving a route that must remain after refresh in the same browser. Viewing route/price is supporting information on the same single bus-route list.

## Shape Confirmation

Confirmed by learner 2026-12-02: "Browser-local tool, link-out map."

Google Maps is used as a **link-out only** (a normal link that opens Google Maps), never an embedded map, API, key, or backend. Live map integration would break KDBM Lite rules and needs trainer approval.

## Version-One Success

Version one is "done enough" today when, on `localhost`:

- The page loads with a fixed list of 60+ sample Malaysian bus routes across KL and Selangor.
- A search box matches route name, origin, destination, and stops.
- An area filter narrows the list to one area, plus an "All areas" option.
- The list shows a limited batch at a time with a "Load more" control, so 60+ cards never all render at once.
- A clear "no matches" message appears when search/filter match nothing.
- Each route shows its name, its stops in order, its price, and a sample timetable (first bus, last bus, about every N minutes).
- Timetables are static sample values, labelled "Sample timetable"; there are no live departure times.
- Each route has an "Open in Google Maps" link that opens in a new tab.
- A user can save any route; saved routes appear in a "Saved routes" area.
- A user can remove a saved route.
- After a full browser refresh, the saved list is the same.
- On a narrow phone screen, the page is readable and every tap target is at least 44px.
- When nothing is saved, the saved area shows a clear empty state.

## Now / Later / Never

### Now

- One page, one data type: a bus route.
- Fixed built-in list of 60+ sample KL/Selangor routes with stops, prices, and an `area` tag.
- Search box (name, origin, destination, stops) and area filter.
- Batched list with "Load more" paging (no infinite scroll).
- Route detail: stops in order, sample timetable (first bus, last bus, frequency), price, and a Google Maps link-out.
- Save a route to a "Saved routes" list.
- Remove a saved route.
- Persist saves with browser `localStorage`.
- Refresh proof, empty-state check, no-match check, and mobile check.

### Later (not in v1)

- Live or real-time bus positions.
- Live fare data from an official source.
- Live departure times, countdowns, or a schedule feed.
- Every real operator route (needs an official feed/API).
- More than one data type (for example timetables plus routes plus tickets).

### Never (in v1)

- Login or accounts.
- Payments or ticket purchase.
- A database or any backend.
- Live APIs or API keys (including Google Maps APIs).
- An embedded interactive map.
- Multi-user sync.
- Uploads or admin screens.

## Assumptions

- The routes are **sample or illustrative** routes with plausible stops and prices, clearly labelled as samples, not official operator data.
- The list targets 60+ routes spread across KL and Selangor areas (`Kuala Lumpur`, `Petaling Jaya`, `Klang`, `Shah Alam`, `Subang Jaya`, `Putrajaya`, `Kajang`, `Ampang`, `Gombak`, `Cyberjaya`, and similar).
- Route ids are readable slugs (e.g. `kls-pj-01`) and must be unique.
- Prices are a single flat fare per route in Malaysian Ringgit (RM) for v1.
- The Google Maps link-out uses a Maps search URL built from the route's origin and destination; it does not need a key.
- The user browses on a modern browser with `localStorage` available.

## Proof Target

- Local: working page at `http://localhost:5173`.
- Saved-data proof: add a route, refresh, and show it is still there.
- Published: deployed to Vercel after pushing to GitHub, with the live URL recorded.

## Trainer / Learner Notes

- 2026-12-02: Learner declared the earlier portfolio project ignored. This is a new project.
- 2026-12-02: Learner asked whether a Google Map route view was possible. Decision: link-out to Google Maps only; no live/embedded map, no API key.
- 2026-12-02: Learner said "up to 4 route destinations" and chose "Save from a fixed list of 4".
- 2026-12-02: Learner asked about Google Maps without API keys and about updating bus times. Decision: Maps stays a plain link-out (no key, no live map); bus times become a static, clearly-labelled sample timetable (first bus, last bus, frequency). Live times and drawn routes need an API/backend and trainer approval, so they are out of v1.
- 2026-12-02: Learner asked for "all routes in KL and Selangor". Explained that needs an official feed/API and billing. Learner chose to expand as far as possible **without an API**: 60+ sample routes with search, area filter, and "Load more" paging. Plans updated before building.
