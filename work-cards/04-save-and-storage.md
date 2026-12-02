# Work Card 04 — Save, Remove, and localStorage Persistence

## Goal

Let the learner save a route, remove it again, and see the saved list survive a browser refresh. This is the core of the browser-local tool shape.

## Inputs

- `build-status.md`
- `build-blueprint.md` (Data / State / Storage Rules)
- `design.md` (Buttons, Saved chip, empty state, refresh proof visibility)
- `work-cards/03-view-route-detail.md` (completed)

## Files likely touched

- `src/App.jsx` (state + storage)
- `src/components/RouteDetail.jsx` (Save / Saved · Remove button)
- `src/components/SavedList.jsx` (create)
- `src/components/RouteCard.jsx` (Saved chip)
- `src/styles/global.css`

## Instructions for the coding agent

1. Add `savedRouteIds` state in `App`, initialised by reading `localStorage` key `kdbm.malaysian-bus-tracker.savedRoutes.v1`.
   - Parse safely: missing/invalid/not-an-array JSON → `[]`. Drop ids not present in `routes`.
   - Wrap reads/writes in `try/catch`; if storage throws, continue in memory and show one small non-blocking notice ("Saved routes won't persist in this browser.").
2. Write the array back to the same key on every change.
3. Add the Save/Remove control in `RouteDetail`: accent-filled "Save route" when unsaved; outline "Saved · Remove" when saved. Toggle updates `savedRouteIds`.
4. Add a "Saved" chip on `RouteCard` when that route's id is in `savedRouteIds`.
5. Create `SavedList`: `<h2>Saved routes (N)</h2>`, one compact row per saved route (name, `formatRM` price, "Remove" button). Empty state when none: "No saved routes yet. Open a route and tap Save route." plus muted line "Routes you save will stay here after you refresh."
6. Removing from either place updates both the list and the card chip.

## What not to do

- Do not store full route copies — store **ids only**.
- Do not use cookies, `sessionStorage`, or any server.
- Do not add anything that needs an API, key, or backend.
- Do not change the storage key name.
- Do not add animations beyond the ≤150ms colour/opacity rule.

## Done when

- Save adds the route to the saved list and changes the button to "Saved · Remove".
- Remove takes it out of the list and clears the card chip.
- After a hard refresh, saved routes are still there.
- Empty state appears when nothing is saved.

## Verification steps

- Storage key `kdbm.malaysian-bus-tracker.savedRoutes.v1` holds a JSON id array (check DevTools → Application → Local Storage).
- Invalid storage (`not-json`) → app loads with empty saved list, no crash.
- Keyboard path works: focus a card → open → Save → Tab to Saved list → Remove.
- Refresh proof: save a route, hard refresh, still saved.
- `npm run build` succeeds.

Design check: saved chip, Save/Remove button states, saved-list rows, empty state, and mobile stacking follow `design.md`.

## Localhost test before continuing

After this card, the learner should test:

- [ ] Open a route and click Save: it appears in "Saved routes" and the button becomes "Saved · Remove".
- [ ] Refresh the browser (F5 / Ctrl+R): the saved route is still listed.
- [ ] Click Remove: it disappears and, with nothing saved, the empty-state message shows.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 04 status, next = Work Card 05) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02.

- New `src/storage.js`: `loadSavedRouteIds(validIds)` and `saveSavedRouteIds(ids)` with key `kdbm.malaysian-bus-tracker.savedRoutes.v1`
- Load drops non-string and unknown ids; bad JSON or a non-array value falls back to an empty list; a throwing (`blocked`) `localStorage` is reported as unavailable
- `App`: `savedRouteIds` state, write-through effect, `storage-notice` when unavailable, saved-routes derivation in save order
- `RouteDetail`: `Save route` (accent) toggles to `Saved · Remove` (outline)
- `RouteCard`: `Saved` chip next to the area tag
- `SavedList`: compact rows with name, price, and a `Remove` button labelled with the route name
- Empty state: "No saved routes yet…" plus the persistence hint
- Verified: build OK; a Node harness exercised save → load, unknown-id dropping, bad JSON, non-array, and blocked storage
