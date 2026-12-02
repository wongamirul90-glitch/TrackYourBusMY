# Work Card 04A — Search, Area Filter, and Load More

## Goal

Make a 60+ route list usable: add a search box and area filter, show routes in batches with a "Load more" button, show a match count, and handle the no-match case.

## Inputs

- `build-status.md`
- `build-blueprint.md` (Filtering and paging rule)
- `design.md` (Layout rule 3, Inputs, Match count, Empty state)
- `work-cards/02a-expand-route-data.md` (completed)

## Files likely touched

- `src/App.jsx`
- `src/components/RouteFilters.jsx` (create)
- `src/components/RouteList.jsx`
- `src/components/RouteCard.jsx` (area tag)
- `src/styles/global.css`

## Instructions for the coding agent

1. Add state in `App`: `query` (`""`), `areaFilter` (`"all"`), `visibleCount` (12).
2. Derive `filteredRoutes`: keep a route when
   - `areaFilter === "all"` or `route.area === areaFilter`, **and**
   - `query` (trimmed, lower-cased) is empty or is found in the route's `name`, `origin`, `destination`, `area`, or any stop.
3. Derive `visibleRoutes = filteredRoutes.slice(0, visibleCount)`.
4. Reset `visibleCount` to 12 whenever `query` or `areaFilter` changes (use an effect or set it in the same handlers — avoid resetting on every render).
5. Create `RouteFilters` with a labelled search input (`<label htmlFor>`) and a labelled `<select>` whose options come from `areas` plus an "All areas" option. Pass values and change handlers from `App`.
6. In `RouteList`: render `visibleRoutes`; show a count line "Showing X of Y routes"; show a "Load more" button when `visibleCount < filteredRoutes.length`, adding 12 to `visibleCount`; when `filteredRoutes.length === 0`, show "No routes match your search." with a "Clear filters" button resetting `query`/`areaFilter`.
7. Show `route.area` as a small muted tag on `RouteCard`.
8. Keep the existing detail selection working: if the active route is filtered out of view, that is fine — do not crash.
9. Style the input, select, count, and "Load more" per `design.md` (44px tall, focus ring, full-width on mobile).

## What not to do

- Do not add sorting, suggestions, fuzzy matching, debounce libraries, or URL params.
- Do not add infinite scroll.
- Do not add save/remove or `localStorage` (card 04).
- Do not change route data (card 02A owns that).
- Do not add any API, backend, key, or network call.

## Done when

- Typing filters the list live and the count updates.
- Choosing an area filters by area; both filters work together.
- "Load more" reveals more matches; changing a filter resets to the first batch.
- No matches → clear message + "Clear filters" restores the full list.

## Verification steps

- Search "puchong" (or a stop name) returns only matching routes.
- Filter to one area, then search inside it, then clear: results behave as expected.
- Count line matches the number of cards shown after "Load more".
- Keyboard: Tab reaches the search input, select, cards, and "Load more"; focus is visible.
- 375px: input/select/button are full-width, no horizontal scroll.
- `npm run build` succeeds.

Design check: input/select styling, match count, no-match state, load-more button, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- [ ] Type an area or stop name in the search box: the route list narrows.
- [ ] Pick an area from the dropdown: only that area's routes show.
- [ ] Click "Load more" to see more routes; type something that matches nothing to see the no-match message, then click "Clear filters".

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 04A status, next = Work Card 04) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02.

- `RouteFilters.jsx`: labelled search input + area `<select>` ("All areas" + 12 areas)
- `App`: `query`, `areaFilter`, `visibleCount` (12) state; `useMemo` filtered list; filter changes reset paging
- `RouteList`: "Showing X of Y routes", "Load more", no-match block with "Clear filters"
- `RouteCard`: area tag pill; card header row keeps name and tag aligned
- CSS: 44px inputs/selects/buttons, focus rings, full-width mobile inputs and load-more
- Verified: `npm run build` OK; dev server transforms `RouteFilters.jsx` and `App.jsx` (200)
