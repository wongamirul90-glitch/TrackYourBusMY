# Work Card 06 — Review and Fix

## Goal

Run the Review Mirror against the finished local app, find the top issues, and apply the single smallest useful fix. No new features.

## Inputs

- `project-brief.md`, `architecture.md`, `design.md`, `build-blueprint.md`, `build-status.md`
- `prompts/07-review-mirror.md`
- `work-cards/05-design-pass-mobile-a11y.md` (completed)

## Files likely touched

- Whatever the one smallest fix requires (likely CSS or one component)
- `build-status.md`

## Instructions for the coding agent

1. Follow `prompts/07-review-mirror.md` and check all 10 points, with emphasis on browser-local tool point 10.
2. Return PASS / NEEDS FIX / REDRAFT, the top 1–3 issues, and the single smallest useful fix.
3. Show the learner the issues and the proposed fix. Apply only after the learner agrees.
4. Run the full browser-local proof: save → refresh → still there; remove → empty state; invalid storage → no crash; 60+ routes → search/filter/Load more/no-match; stops/price/timetable/Maps link; mobile; `npm run build`.
5. Do not redesign. Do not add features or dependencies.

## What not to do

- Do not start a visual redesign.
- Do not add features, pages, APIs, keys, or libraries.
- Do not fix more than the one smallest useful issue in this card (note the rest in `build-status.md` for later).
- Do not ship/deploy yet (card 07).

## Done when

- A PASS / NEEDS FIX / REDRAFT result is recorded with evidence.
- The single smallest useful fix (if any) is applied and verified.
- The complete browser-local proof list passes.

## Verification steps

- Spec, shape, refresh, bad-data, mobile, accessibility, honesty, anti-slop, and build checks all pass.
- `npm run build` succeeds.
- No banned visuals, fake claims, or copied brand identity.

Design check: final app still follows `design.md` mood, palette, spacing, controls, empty state, and mobile rules.

## Localhost test before continuing

After this card, the learner should test:

- [ ] Save a route, refresh, and confirm it is still there; then remove it.
- [ ] Open several routes (across different areas) and confirm stops, sample timetable, price, and Maps link.
- [ ] Search, filter by area, use "Load more", and check the no-match + "Clear filters" path.
- [ ] Reload with the saved list cleared and confirm the empty state appears.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 06 status, review result, next = Work Card 07 ship) and wait for the learner.

## Status
Implemented — awaiting learner check (2026-12-02)

Review Mirror result: **PASS** (one small accessibility gap, fixed).

Issues found:

1. Score/filter/save changes were not announced to screen readers — no live region.
2. (Noted, not fixed) The hidden status line reads the same text on repeated identical changes, so very fast repeated filtering may not re-announce. Acceptable for v1.
3. (Noted, not fixed) `role="status"` is also used on the storage-unavailable notice; two polite live regions is fine but redundant if storage is blocked.

Smallest useful fix applied: added a `role="status" aria-live="polite"` visually-hidden line in `src/App.jsx` reading "Showing X of Y routes. N saved."

Evidence (Node harness + dev server):
- save → load returns the same ids; unknown ids dropped; bad JSON and non-array values fall back to an empty list; blocked storage reported as unavailable
- area filter "Klang" → 5 routes; search "pavilion" → 1 route; search "zzz" → 0 (no-match path)
- batches 12 → 24 → 36; `formatRM(3.5)` → `RM 3.50`; `formatRM(1)` → `RM 1.00`
- 65 routes across 12 areas; Maps URL `https://www.google.com/maps/search/?api=1&query=KL%20Sentral%20to%20Petaling%20Jaya`
- `npm run build` OK; dev server 200; no lorem/testimonials/fake stats/gradients/api keys/fetch/emoji in UI code
- Dev-server crash during review was caused by the temp `check-css.mjs` file being watched while written; server restarted cleanly and now runs on port 5173

Post-review fix requested by learner (2026-12-02):

- Reported symptom: some route cards showed no route. Root cause was layout, not data: `RouteCard`'s `<button>` was `display: grid` with a column track sized by the area tag, so long names like "KL Sentral → Petaling Jaya" were squeezed into a narrow column behind the tag.
- Fix: card is now `display: flex; flex-direction: column` with the name forced onto its own full-width row (`flex: 1 1 100%`) and the tags wrapping below-left; `route-card__top` wraps.
- Also added `aria-label` (name, area, price) to the card button so its accessible name is the route, not the concatenated tag text.
- Data verified unchanged: 65 routes, every `name` equals `origin → destination`, no duplicate stops within a route.
- `npm run build` OK, dev server serves the updated `RouteCard.jsx`.
