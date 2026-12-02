# Work Card 02 — Route List (First Visible Version)

## Goal

Render the four sample routes as readable cards so the learner can see the routes, their start → end, and their price. Selecting a route is a later card; here the cards are display-only.

## Inputs

- `build-status.md`
- `build-blueprint.md` (Data rules, Design Direction Summary)
- `design.md` (Cards, Color, Typography, Layout rule 3)
- `work-cards/01-project-skeleton.md` (completed)

## Files likely touched

- `src/App.jsx`
- `src/components/RouteList.jsx` (create)
- `src/components/RouteCard.jsx` (create)
- `src/styles/global.css`
- `src/routes.js` (read only)

## Instructions for the coding agent

1. `RouteList` maps `routes` from `src/routes.js` into `RouteCard` components. Add an `<h2>Routes</h2>` heading above them.
2. `RouteCard` shows, per route: the route `name` (600 weight), an origin → destination line in muted text, and the price using `formatRM(priceRM)`. Keep the card to name, origin → destination, and price only — no stops, no timetable.
3. Style cards per `design.md`: white surface, 1px `#E1E5E8` border, 8px radius, 16px padding, soft shadow, content left-aligned, price visually distinct (bold, own line if space is tight).
4. One column on mobile; two columns at ≥900px. Cards must not overflow at 320px.
5. Remove the placeholder "Routes" heading from the shell if one was added in card 01, so there is exactly one.

## What not to do

- Do not add click-to-select behaviour or a detail panel (card 03).
- Do not add save/remove buttons or `localStorage` (card 04).
- Do not show stops or timetable on the card.
- Do not change the route data values.
- Do not add libraries or fetch anything.

## Done when

- Four route cards render under one "Routes" heading.
- Each card shows name, origin → destination, and `RM x.xx` price.
- Layout is one column narrow, two columns wide, with no overflow.

## Verification steps

- All four routes appear with correct names and prices matching `src/routes.js`.
- Price text reads like `RM 3.50` (two decimals).
- At ~375px width there is a single column and no horizontal scroll.
- Console has no errors; `npm run build` succeeds.

Design check: item card/list style, spacing, border, price emphasis, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- [ ] Four route cards are visible with names, origin → destination, and price.
- [ ] Prices read like "RM 3.50".
- [ ] Shrink the window to phone width: cards stack in one column, nothing is cut off.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 02 status, next = Work Card 03) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02.

- Created `RouteList.jsx` and `RouteCard.jsx` (name, origin → destination, `formatRM` price)
- `App.jsx` renders `RouteList` with the four routes under one "Routes" heading
- CSS: card surface/border/shadow/radius, 1 column → 2 columns at ≥900px, `overflow-wrap` for long names
- Verified: `npm run build` OK (34 modules), dev server transforms `RouteList.jsx` (200)
