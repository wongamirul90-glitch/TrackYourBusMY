# Work Card 03 — Route Detail, Sample Timetable, and Maps Link

## Goal

Let the learner open a route and read everything about it: stops in order, a clearly labelled sample timetable, the price, and a link that opens the route in Google Maps in a new tab. This card makes the cards interactive but does not save anything.

## Inputs

- `build-status.md`
- `build-blueprint.md` (Sample timetable rule, Implementation rules 6 and 8)
- `design.md` (Layout rule 4, Status chips, Google Maps link style)
- `work-cards/02-static-layout.md` (completed)

## Files likely touched

- `src/App.jsx`
- `src/components/RouteCard.jsx` (make it a button / clickable)
- `src/components/RouteDetail.jsx` (create)
- `src/styles/global.css`

## Instructions for the coding agent

1. Add `activeRouteId` state in `App` (not persisted). Clicking a `RouteCard` sets it. Render the card as a real `<button>` (or wrap content in one) with an accessible name combining name + destination + price.
2. Render `RouteDetail` for the active route below the route list. When none is selected, show one calm line: "Select a route to see its stops, sample times and price." Do not render a large empty panel.
3. `RouteDetail` shows:
   - `<h2>` with the route name;
   - price via `formatRM`;
   - stops as a real ordered list `<ol><li>` in array order;
   - a compact "Sample timetable" block: "First bus HH:MM · Last bus HH:MM · About every N minutes" from `schedule`, with a small muted "Sample timetable" label above it;
   - an "Open in Google Maps" `<a>` to `https://www.google.com/maps/search/?api=1&query=` + `encodeURIComponent(origin + " to " + destination)`, with `target="_blank"` and `rel="noopener noreferrer"`, accessible label naming the route and "(opens in a new tab)";
   - a selected-card highlight on the active route (accent border, not heavy fill).
4. Style the detail panel per `design.md`. Add the Maps-link style (accent, `↗`, padding to reach 44px tap target).

## What not to do

- Do not add Save/Remove buttons or any `localStorage` (card 04).
- Do not embed a map, iframe, or use any Google Maps API/SDK/key.
- Do not compute times from the current clock or show "next bus".
- Do not label the timetable as live or official.

## Done when

- Clicking a route opens its detail with stops in order, sample timetable, price.
- The Maps link opens Google Maps in a new tab with the right origin/destination.
- Active card is visually indicated (border) and detail is accessible by keyboard.

## Verification steps

- Keyboard tab reaches each route card, Enter opens detail; the Maps link is focusable and labelled.
- Stops render in the same order as `src/routes.js`.
- Timetable shows first bus, last bus, frequency, labelled "Sample timetable".
- Maps link URL is correct and opens a new tab; no key in the URL.
- Mobile: detail stacks cleanly, no overflow; `npm run build` succeeds.

Design check: detail layout, stops list, timetable label, delete/mark affordance placeholders, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- [ ] Click a route card: you see its stops in order, sample timetable, and price.
- [ ] Click "Open in Google Maps": a new tab opens Google Maps for that route.
- [ ] The timetable is clearly labelled as sample and shows no live/countdown wording.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 03 status, next = Work Card 04) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02 (re-checked together with Work Card 04A).

- `RouteCard` is now a real `<button>` with `aria-pressed`; `RouteList` passes active state + `onSelect`
- `App` holds `activeRouteId` (not persisted) and renders `RouteDetail`
- `RouteDetail` shows name, fare, ordered `<ol>` stops, "Sample timetable" (first/last/frequency), and the Google Maps `<a>` with `target="_blank"` + `rel="noopener noreferrer"` and a `visually-hidden` "(…, opens in a new tab)" suffix
- Empty state when nothing selected: "Select a route to see its stops, sample times and price."
- CSS: active card accent left border + tint, focus-visible ring, 44px tap targets
- Verified: `npm run build` OK, dev server transforms `RouteDetail.jsx` (200)
- Learner check carried over: the 2026-12-02 learner review was replaced by the scope expansion; re-check after Work Card 04A
