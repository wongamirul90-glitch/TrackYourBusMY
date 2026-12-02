# Design Direction

## Design Inspiration URL

- Inspiration: `getdesign.md` — **not used this session** (learner chose a fallback style instead).
- Fallback chosen: **Calm productivity app** (tidy panels, muted color, quiet cards, plain readable type).
- Learner-adjusted mood: keep the calm-productivity structure but make it feel **official / trustworthy**, in the spirit of a transit authority info page.

The inspiration is style direction only, not a clone target.

## What We Borrow

- **Layout**: tidy stacked panels — route list, route detail, saved routes — each in its own bordered block. Clear top-to-bottom order. No overlapping cards, no grid gymnastics.
- **Spacing**: generous breathing room. 24–40px gaps between sections, 16–20px padding inside cards. Never cram two ideas into one card.
- **Color mood**: muted, low-noise. Warm off-white page, white surfaces, one restrained accent (transit blue). Color is used for meaning (price, saved state), not decoration.
- **Typography feel**: plain system sans, strong hierarchy via weight and size only. No script, no display fonts.
- **Cards**: quiet cards with a 1px border and a very soft shadow. Slightly rounded corners (8–10px). Content left-aligned in a predictable rhythm.
- **Buttons**: clear, slightly compact, obvious state change. "Save route" (accent filled) becomes "Saved / Remove" (muted outline). 44px minimum height.
- **Mobile feel**: same calm, single column, one thing at a time. Nothing hidden behind hover.

## What We Do Not Copy

- **Brand/logo**: no transit-operator logos, no Prasarana/Rapid KL/MyRapid marks, no invented company logo. Text name only.
- **Content/copy**: no copied route names, descriptions, or marketing lines from any transit site. Route names are our own sample data, labelled as samples.
- **Testimonials/stats**: no testimonials. No ridership numbers, no "trusted by N riders", no fake metrics.
- **Photos/private identity**: no official photos of buses, drivers, stops, or branded vehicles. No real people.
- **Exact layout if it would look like a clone**: we steal the calm-panel rhythm, not any specific site's sections, hero, or menu.
- **Livery/colors**: do not reproduce official transit brand colors or liveries.

## Visual Mood

Official, calm, trustworthy, plain, helpful.

(Explicitly not: playful, premium-glossy, bold/energetic.)

## Layout Rules

Single page, max content width ~960px, centred, with 20px side gutters on mobile.

Section order and rules:

1. **Header** — app name "Malaysian Bus Tracker" as the only `<h1>`; one short line below it: "Sample routes for Malaysian buses. Save the ones you use — they stay in this browser." No nav menu.
2. **Sample notice** — a small, calm info strip directly under the header: "Sample data — stops, prices, and timetables are illustrative, not official operator information." Muted background, small text, always visible.
3. **Search + filter bar** — inside the Routes panel, above the cards. A full-width search input with a visible `<label>` "Search routes" and placeholder "Route name, stop, or area". Next to it (stacked on mobile) an area `<select>` with a visible label "Area" and an "All areas" first option. Same border, radius, and focus ring as cards.
4. **Route list** — a section heading "Routes" (`<h2>`) with a match count (e.g. "Routes (12 of 64)") and the route cards. Two columns at ≥900px, one column below. A "Load more" button sits centred below the cards when more matches exist. When nothing matches: one calm block "No routes match your search." with a "Clear filters" button.
5. **Route detail panel** — appears below the route list once a route is selected. `<h2>` with the route name, a price line, an ordered list of stops, a compact "Sample timetable" block (first bus, last bus, about every N minutes), then the controls row: "Open in Google Maps" (link) + "Save route" (button). When nothing is selected, this panel is absent or shows one calm line: "Select a route to see its stops, sample times and price." No large empty box.
6. **Saved routes** — `<h2>` "Saved routes" and a count (e.g. "Saved routes (2)"). Each saved entry is a compact row: route name, price, remove button. Empty state described below.
7. **Footer** — one line repeating the sample-data note and the storage note ("Saved routes are stored in this browser only.").

Primary action: **Save route** inside the detail panel. Only one accent-filled button style on the page.

## Color / Contrast Rules

- Page background: warm off-white `#F7F7F4`
- Card/panel surface: `#FFFFFF`
- Primary text: `#16202A` (near-black, cool)
- Muted text: `#57646F`
- Border: `#E1E5E8`
- Accent (primary button, links, focus ring): `#1D4F91` (transit blue)
- Accent hover: `#163C6E`
- Price emphasis: `#16202A` bold, with a small muted "RM" prefix
- Saved/active state: accent-tinted background `#EAF1F8` with `#1D4F91` text
- Sample-notice strip: `#FDF6E3` background with `#7A5C00` text (amber, not alarm-red)
- All text on its background must meet WCAG AA (≥4.5:1 body, ≥3:1 large). Never grey-on-grey below that.
- No gradients. No glass/blur. No glow.

## Typography Feel

- Official and trustworthy, not decorative.
- System font stack: `-apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`.
- Weights: 400 body, 600 headings and button labels. No 300 thin, no 800 heavy.
- Sizes: h1 28px (mobile) / 32px (desktop); h2 18–20px; body 16px; small 13–14px.
- Line height 1.5 for body, 1.25 for headings.
- Numbers: prices shown as `RM 3.50` in text form (not tabular tricks). Stop lists use `<ol>` so order is explicit.
- Exactly one `<h1>` on the page.

## Component Style

**Buttons**
- Primary ("Save route"): filled accent `#1D4F91`, white text, 8px radius, 12px vertical / 18px horizontal padding, min-height 44px, weight 600.
- Secondary ("Remove" in saved list): text/outline button, muted border, muted text, min-height 44px.
- Saved state on the detail button: outline style with label "Saved · Remove", accent text on tinted background.
- Hover and focus states must be visible; focus ring is a 2px `#1D4F91` outline with 2px offset.
- Cursor pointer; never color-only state — the label text also changes.

**Cards**
- Route card: white surface, 1px `#E1E5E8` border, 8px radius, 16px padding, soft shadow `0 1px 2px rgba(22,32,42,0.06)`.
- Content per card: route name (600 weight), origin → destination line (muted, with an arrow character), price aligned right or on its own line, small "Saved" chip when saved.
- The whole card is a button (or contains one) with an accessible name; clicking opens the detail panel.
- Selected card gets a 2px accent left border or accent border — not a heavy fill.

**Inputs**
- Search input: white background, 1px `#E1E5E8` border, 8px radius, 12px vertical / 14px horizontal padding, min-height 44px, 16px text (prevents iOS zoom), visible label above it.
- Area select: same visual treatment; native `<select>` styled only with border/radius/padding/size, no custom dropdown widget.
- Focus: same 2px accent ring as buttons.

**Status chips / labels**
- "Saved" chip: small pill, accent tint background, accent text, 600 weight, 12px text.
- Area tag on a route card: small muted pill with the area name, 12px, so cards stay scannable in a 60+ list.
- "Sample" mark: appears once in the sample-notice strip and in the footer, not repeated on every card (that would add clutter).
- "Sample timetable" sub-label: small muted text above the three timetable values, so nobody mistakes the times for live data.
- Match count next to the Routes heading ("12 of 64") in muted 13px text.

**Empty state (saved routes)**
- A single calm line inside the saved panel: "No saved routes yet. Open a route and tap Save route." 
- Optionally one muted supporting line: "Routes you save will stay here after you refresh." No illustration, no giant icon.

**Refresh proof visibility**
- The saved panel always shows the count. The footer states that saved routes are stored in this browser only, so the learner knows where to look after refreshing.

**Delete affordance**
- Available in two places: the detail button ("Saved · Remove") and the saved-list row ("Remove"). Both are real buttons with clear text. Removing clears the saved chip on the route card.

**Google Maps link**
- Text link with an external-link arrow glyph `↗`, accent color, underline on hover.
- Opens in a new tab: `target="_blank"`, `rel="noopener noreferrer"`.
- Accessible name includes the route: "Open KL Sentral → Petaling Jaya in Google Maps (opens in a new tab)".

## Mobile Rules

- Below 720px: single column, everything stacked in the section order above.
- Search input and area select stack full-width; both 44px tall.
- With 60+ routes, only one batch shows at a time so the page never becomes a 60-card wall on a phone. "Load more" is a full-width, 44px button on mobile.
- Route cards keep price on its own line if space is tight; never let the price and long stop names overlap or truncate mid-word.
- Buttons and cards are at least 44px tall; the Maps link gets extra vertical padding to reach 44px tap height.
- Section headings sticky is **not** used. No fixed bottom bar in v1.
- No hover-only information: saved state, price, and stops are always visible without hover.
- Long stop names wrap; the page must never scroll horizontally at 320–375px.
- Detail panel scrolls into view when a route is selected on mobile (smooth scroll is optional; position jump is acceptable).

## Accessibility Basics

- Readable contrast per the color rules above (AA minimum).
- Visible focus ring on every interactive element (cards, buttons, links).
- Real `<button>` and `<a>` elements — no clickable `<div>`s.
- Route cards have an accessible name combining name, destination, and price.
- Price is announced in text ("RM 3.50"), not conveyed by color.
- The saved/selected state is announced by text change, not just color.
- Stop lists use `<ol>` with `<li>` so order is machine-readable.
- Heading order: one `<h1>`, then `<h2>` per section, no skipped levels.
- Search input and area select have visible, programmatically associated labels.
- Filter results update without a page reload; the match count is plain text so screen readers can read it.
- New-tab links are labelled "(opens in a new tab)".
- No motion beyond simple color/opacity transitions ≤150ms; respect `prefers-reduced-motion`.

## Background Motif (approved 2026-12-02)

A very subtle, page-wide decoration, hand-drawn as inline SVG in our own code (no images, no downloads, no API).

Includes:

- one small **bus glyph** near the top-left of the page background;
- one or two **squiggly route lines** (like a route map sketch) running behind the panels;
- two or three small **road signs** showing KL-area destinations (e.g. "KL Sentral", "Kajang");
- a couple of small **map-pin and stop-dot accents** for texture.

Rules that keep it safe:

- Rendered in the accent colour at **8–10% opacity** only, on the page background — never inside a panel.
- Fixed as a decorative layer behind the content; content panels keep their solid white surface on top, so no text sits on the artwork.
- `aria-hidden="true"` and `pointer-events: none` — never announced, never clickable.
- Hidden entirely below 900px, hidden for `prefers-reduced-motion`.
- Max 14 visual elements visible at once (bus, 2 route lines, 3 signs, 2 map pins, 6 small generic app icons) — it must read as texture, not a scene.
- The small icons are **generic and invented** (bus-in-circle, clock, bus-route arc, grid, chart, crosshair). They are not real company logos and must not resemble any existing brand.
- **Floating treatment:** each element gets a soft drop shadow and drifts gently (slow up/down bob plus a few degrees of rotation, 9–18 s cycles, staggered so they do not move in sync). No mouse-follow parallax, no 3D tilt, no spin.
- Sign labels are decoration, not information.

If it ever competes with content for attention, reduce opacity or remove an element rather than adding more.

## Anti-Slop Rules

- No fake logos.
- No fake testimonials.
- No fake stats unless clearly marked sample (v1 shows no stats at all beyond the saved count).
- No "lorem ipsum" in final proof.
- No gradient blobs, glassmorphism, glow, or blur.
- No decorative imagery **except** the approved subtle background motif described below.
- No emoji decoration in UI copy.
- No invented official operator claims or fake real-time data.
- Never imply live bus tracking: the timetable is labelled "Sample timetable" and shows only first bus, last bus, and frequency.
- One clear primary action: Save route.
- Readable on phone width (320px up).
- No generic AI filler copy ("supercharge your journey", "seamlessly"). Plain sentences only.
- Cards never hold more than: name, origin → destination, area tag, price, saved chip. Stops live in the detail panel, not the card.
- No 60-card wall: the list is always batched.

## Design Verification Checklist

- [ ] The first screen matches the official/calm mood (muted color, plain type, one accent).
- [ ] The layout supports the user goal: see routes → see stops + price → save → remove.
- [ ] Mobile width (375px and 320px) is readable with no horizontal scroll.
- [ ] Nothing clones another brand, transit operator, livery, logo, or copy.
- [ ] The build avoids fake claims and generic AI decoration.
- [ ] Only one accent-filled button style exists on the page.
- [ ] Saved state is shown by both colour and text.
- [ ] The empty state is present and clear.
- [ ] The no-match state and "Clear filters" work.
- [ ] Search and area filter are labelled, 44px tall, and readable on mobile.
- [ ] The Google Maps link is a real link, opens a new tab, and is labelled for screen readers.
