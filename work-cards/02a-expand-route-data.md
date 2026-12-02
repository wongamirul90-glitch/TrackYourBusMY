# Work Card 02A — Expand Route Data to 60+ Sample Routes

## Goal

Grow `src/routes.js` from 4 routes to 60+ clearly-labelled sample Kuala Lumpur and Selangor routes, each with an `area` tag, and export the area list for the upcoming filter. No UI changes in this card beyond what already exists.

## Inputs

- `build-status.md`
- `build-blueprint.md` (Data / State / Storage Rules, "The sample route set")
- `work-cards/03-view-route-detail.md` (completed)

## Files likely touched

- `src/routes.js`
- `build-status.md`

## Instructions for the coding agent

1. Keep the existing four routes; add to reach **at least 60** (target ~64).
2. Every route object must have: `id` (unique slug), `name`, `origin`, `destination`, `area`, `priceRM`, `stops` (4–6 ordered names), `schedule` (`firstBus`, `lastBus`, `frequencyMinutes`).
3. Areas to include (each with 3–6 routes): `Kuala Lumpur`, `Petaling Jaya`, `Klang`, `Shah Alam`, `Subang Jaya`, `Puchong`, `Putrajaya`, `Cyberjaya`, `Kajang`, `Ampang`, `Gombak`, `Cheras`.
4. `name` should read `<origin> → <destination>` so it matches the card.
5. Export `areas` — a sorted array of unique area values derived from the routes.
6. Keep `formatRM` exported. Group the routes by area with short section comments so the file stays readable.
7. Verify no duplicate `id` values.

## What not to do

- Do not add search, filter, or "Load more" yet (card 04A).
- Do not touch save/remove or `localStorage` (card 04).
- Do not change the storage key name.
- Do not add any API, backend, key, or network call.
- Do not invent official operator names, real route numbers, or real published timetables — values are sample data.

## Done when

- `routes.js` contains 60+ unique routes with all fields present.
- `areas` is exported and every `area` value in the routes appears in it.
- The app still loads and shows cards for the first routes.

## Verification steps

- Count routes: at least 60; ids unique; every route has `area`, `stops.length >= 4`, and a `schedule` with all three fields.
- `areas` has no duplicates and matches the route data.
- `npm run dev` renders without errors; `npm run build` succeeds.

Design check: area values stay plain names (no brand styling); cards still follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- [ ] The page still loads and shows route cards.
- [ ] Route cards still look the same; you can open one and see stops and sample timetable.
- [ ] `src/routes.js` contains 60 or more route entries with an `area` field.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 02A status, next = Work Card 04A) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02.

- `src/routes.js` now holds 65 routes across 12 areas (Kuala Lumpur, Petaling Jaya, Klang, Shah Alam, Subang Jaya, Puchong, Putrajaya, Cyberjaya, Kajang, Ampang, Gombak, Cheras)
- Every route has unique `id`, `area`, 4–6 stops, and a three-field `schedule`
- `areas` exported (sorted unique names) for the filter
- Verified by script: 65 routes, 65 unique ids, 0 invalid items, 12 areas; `npm run build` OK
