# Work Card 05 — Design Pass, Mobile, and Accessibility

## Goal

Bring the working app in line with `design.md`: official/calm palette and type, responsive stacking, focus states, tap targets, and accessibility. No new behaviour.

## Inputs

- `build-status.md`
- `design.md` (all sections)
- `build-blueprint.md` (Implementation rules 2–5, 13)
- `work-cards/04-save-and-storage.md` (completed)

## Files likely touched

- `src/styles/global.css`
- Component markup only where needed for semantics/a11y
- `src/App.jsx` (only if heading order needs fixing)

## Instructions for the coding agent

1. Apply the exact palette from `design.md` as CSS variables and use them everywhere (page, surface, text, muted, border, accent, accent-hover, saved tint, sample strip).
2. Typography: one `<h1>`, `<h2>` per section, weights 400/600 only, sizes per `design.md`, line-height 1.5 body.
3. Focus: visible `2px #1D4F91` outline with 2px offset on cards, buttons, and the Maps link.
4. Tap targets: every button/link/card ≥44px tall on mobile.
5. Mobile: single column below 720px, no horizontal scroll at 320–375px, long stop names wrap, detail panel readable.
6. Accessibility: real `<button>`/`<a>`, saved/selected state conveyed by text not colour alone, price in text, `<ol>` for stops, new-tab link labelled, `prefers-reduced-motion` respected.
7. Remove any banned visuals: gradients, glass, glow, emoji decoration, generic filler copy.
8. Keep exactly one accent-filled button style on the page (Save route).

## What not to do

- Do not change data, logic, or storage behaviour.
- Do not add libraries or frameworks.
- Do not add decorative imagery, icons beyond the `↗` link glyph, or animations.
- Do not break the refresh/empty-state behaviour from card 04.

## Done when

- Page matches `design.md` mood, palette, type, spacing.
- Mobile widths 320px and 375px are readable with no overflow and 44px targets.
- Keyboard-only use works with visible focus throughout.
- No banned visuals remain.

## Verification steps

- 320px and 375px: one column, no horizontal scroll, tap targets ≥44px.
- Tab through the whole page: focus is always visible and ordered logically.
- One `<h1>` only; headings step h1 → h2.
- Saved state shown by colour + text.
- Contrast check on muted text and the sample strip meets AA.
- `npm run build` succeeds.

Design check: item card/list, input (none), update/delete controls, empty state, and mobile stacking follow `design.md`; anti-slop rules hold.

## Localhost test before continuing

After this card, the learner should test:

- [ ] On a phone-width window, everything is readable and nothing is cut off or scrolls sideways.
- [ ] You can tab through routes, Save, and Remove with a clearly visible focus ring.
- [ ] The page looks calm and official as described in `design.md` (no gradients, glass, or emoji).

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

Stop after verification. Update `build-status.md` (work card 05 status, next = Work Card 06) and wait for the learner.

## Status
Implemented and learner-confirmed complete 2026-12-02.

- Rewrote `global.css` in a clear order (tokens → layout → notices → filters → cards → detail → buttons → saved → responsive). Fixed a structural bug where the filter/card rules had been nested inside `@media (min-width: 900px)`.
- Added `--notice-border` token; notices now share it instead of a hard-coded hex.
- Unified focus: all controls use `outline: none` + `box-shadow` ring (`2px` white gap + `2px` accent), so no rules can remove the focus with `outline: none`.
- Cards always keep a `4px` left border (`transparent` when inactive) so selecting one does not shift the layout.
- Saved chip now also has an outline so it reads by more than colour alone.
- Filter bar becomes 2 columns at ≥720px; cards become 2 columns at ≥900px; inputs/selects are full-width and 44px below that.
- Maps link gets 10px horizontal padding in the actions row so its tap area is ≥44×44.
- Verified: CSS braces balanced, single `.route-list` base rule + one media override, heading check (one `h1`, `h2`/`h3` below), banned-visual grep (no gradient/blur/glasshalo), `npm run build` OK
