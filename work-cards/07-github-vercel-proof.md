# Work Card 07 — GitHub and Vercel Proof

## Goal

Publish the working app to GitHub and Vercel and capture proof.

## Inputs

- `prompts/08-github-vercel-proof.md`
- `build-status.md`
- `work-cards/06-review-and-fix.md` (completed, result PASS)

## Files likely touched

- `.gitignore` (ensure `node_modules/`, `dist/`, `.npm-cache/` ignored)
- `.git` (initialised in this card)
- `build-status.md`

## Instructions for the coding agent

1. Confirm `git --version` and Git identity; set identity only if missing.
2. Ensure `.gitignore` covers `node_modules/`, `dist/`, and `.npm-cache/`.
3. `git init`, `git add .`, `git commit -m "build: complete kdbm lite project"`.
4. Learner creates an empty GitHub repo (no README/license/gitignore), then:
   `git branch -M main`, `git remote add origin <repo-url>`, `git push -u origin main`.
5. On Vercel: Add New Project → import the repo → build command `npm run build`, output directory `dist` → Deploy.
6. Open the live URL and re-run the main flow (routes, stops/timetable/price, Maps link, save, refresh, remove).
7. Record the proof used (live URL + GitHub URL preferred) in `build-status.md` and set `Current KDBM Lite stage: Shipped`.

## What not to do

- Do not add a backend, API, key, or secret.
- Do not commit `node_modules/`, `dist/`, or `.npm-cache/`.
- Do not add README/license on GitHub's side during repo creation.
- Do not change app behaviour during shipping.

## Done when

- Repo is pushed to GitHub.
- Vercel deploy succeeds and the live URL works.
- Saved routes still persist on the live URL (same browser).
- Proof recorded in `build-status.md`.

## Verification steps

- GitHub repo URL loads and contains the source.
- Vercel live URL loads the app in a fresh browser.
- On the live URL: four routes, sample timetable, Maps link, save → refresh → still saved.
- No secrets or keys in the repo.
- `build-status.md` shows stage `Shipped` with links.

Design check: the shipped app looks the same as the local design-approved version and remains readable on mobile.

## Localhost test before continuing

After this card, the learner should test:

- [ ] The Vercel live URL opens and shows the four routes.
- [ ] Save a route on the live URL, refresh, and confirm it is still saved.
- [ ] The GitHub repo URL opens and shows your project files.

If all tests pass, reply `continue`.
If GitHub or Vercel is blocked, reply `fix` and describe the blocker so we can record fallback proof.

## Stop condition

Stop after verification. Update `build-status.md` (work card 07 status, proof links, stage `Shipped`) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-03.

- GitHub: https://github.com/wongamirul90-glitch/malaysian-bus-tracker — `main` at `255839b`, working tree clean
- Vercel: https://malaysian-bus-tracker.vercel.app — deploy succeeded, HTTP 200
- Live verification (agent): page returns 200 with title "Malaysian Bus Tracker"; serves `assets/index-9h0ydfNG.js` and `assets/index-CR4F6RBm.css`; the live bundle contains the storage key `kdbm.malaysian-bus-tracker.savedRoutes.v1`, `travelmode`, "Load more", "No routes match your search", route names and stops
- Live verification (learner): opened the URL, page works; save → refresh persisted
- No secrets or keys in the repo; `node_modules/`, `dist/`, `.npm-cache/` not tracked
