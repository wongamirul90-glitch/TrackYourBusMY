# Work Card 01 — Project Skeleton

## Goal

Stand up the Vite + React shell for the Malaysian Bus Tracker and clear out the ignored portfolio leftovers, so later cards have a clean base. End state: `npm run dev` shows a page with the app name, the sample-data notice strip, and placeholder section headings.

## Inputs

- `build-status.md`
- `build-blueprint.md` (File and Folder Expectations, Implementation Rules)
- `design.md` (Layout Rules 1–2, Color rules, Typography)

## Files likely touched

- `package.json` (verify only unless deps are missing)
- `vite.config.js` (verify React plugin registered)
- `index.html` (title/meta)
- `src/main.jsx`
- `src/App.jsx`
- `src/styles/global.css`
- `src/routes.js` (create with the four sample routes, full data)
- `src/components/Header.jsx`, `Footer.jsx`
- delete leftovers: `src/siteContent.js`, `src/components/Hero.jsx`, `src/components/ProjectCard.jsx`, `src/components/ProjectSection.jsx`

## Instructions for the coding agent

1. Confirm the app is Vite + React 19 with `@vitejs/plugin-react` registered in `vite.config.js`. If a needed dependency is missing, install it (registry workaround: `--registry=https://registry.npmmirror.com --cache .npm-cache`; approve esbuild scripts with `npm install-scripts approve esbuild` if blocked).
2. Delete the four portfolio leftover files listed above. Do not delete any planning markdown.
3. Create `src/routes.js` exporting a `routes` array of exactly four route objects, using the shape in `build-blueprint.md`: `{ id, name, origin, destination, priceRM, stops, schedule }`.
   - ids: `kls-pj`, `kls-midvalley`, `klcc-bb`, `jb-larkin`
   - names: `KL Sentral → Petaling Jaya`, `KL Sentral → Mid Valley`, `KLCC → Bukit Bintang`, `JB Sentral → Larkin`
   - `stops`: 4–6 realistic-ordered stop names each (sample values)
   - `priceRM`: plausible sample fares roughly 1.00–6.00
   - `schedule`: `{ firstBus, lastBus, frequencyMinutes }` sample values
   - Also export a small helper `formatRM(n)` returning e.g. `RM 3.50`.
4. Build a minimal page shell in `src/App.jsx`: `Header` (one `<h1>` "Malaysian Bus Tracker" + one short line), a sample notice strip ("Sample data — stops, prices, and timetables are illustrative, not official operator information."), and placeholder `<h2>` headings `Routes`, `Saved routes`, plus `Footer` (sample + storage note).
5. Add base CSS in `src/styles/global.css`: palette variables from `design.md`, system font stack, max width ~960px, 20px gutters, basic heading sizes.
6. No interactivity yet. No route cards yet. No storage yet.

## What not to do

- Do not render route cards or the detail panel yet (card 02/03).
- Do not add save/remove or `localStorage` (card 04).
- Do not add any API, backend, database, auth, key, or network call.
- Do not add CSS frameworks, routers, or extra libraries.
- Do not edit the planning markdown files.

## Done when

- Dev server runs with no errors.
- Page shows: header with one `<h1>`, the sample notice strip, the two section headings, and the footer.
- `src/routes.js` exists with four complete route objects.
- Portfolio leftover files are gone and nothing imports them.

## Verification steps

- `npm run dev` starts and the page loads at `http://localhost:5173`.
- Console has no red errors.
- Grep the source for `siteContent|ProjectCard|ProjectSection|Hero` and confirm no imports remain.
- `npm run build` succeeds.

Design check: header, sample strip, spacing, palette, and one-`<h1>` rule follow `design.md` mood and typography.

## Localhost test before continuing

After this card, the learner should test:

- [ ] `npm run dev` starts and `http://localhost:5173` loads.
- [ ] You see "Malaysian Bus Tracker", the sample-data notice strip, "Routes", "Saved routes", and the footer line.
- [ ] There are no red errors in the browser console.

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (phase log, work card 01 status, next instruction = Work Card 02) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02.

- Deleted portfolio leftovers: `src/siteContent.js`, `Hero.jsx`, `ProjectCard.jsx`, `ProjectSection.jsx`
- Created `src/routes.js` (4 routes + `formatRM`), `src/components/Header.jsx`, rewrote `Footer.jsx`
- `src/App.jsx` shell: header, sample notice strip, two panels with `<h2>` headings
- `src/styles/global.css` base palette/type/layout; `index.html` title/meta updated; `package.json` name updated
- Verified: `npm run build` OK (31 modules), dev server on `http://localhost:5173` returns 200, App.jsx transforms, no leftover imports
