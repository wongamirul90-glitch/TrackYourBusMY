# Route data: how to add real routes

The site's route list comes from **one spreadsheet**: `data/routes.csv`.
`src/routes.js` is generated from it — do not edit `src/routes.js` by hand.

## Columns

| Column | Meaning | Example |
|---|---|---|
| `id` | unique slug, no spaces | `u84-kls-pasarseni` |
| `area` | one of the existing area names | `Kuala Lumpur` |
| `name` | shown as the card title, `A → B` | `U84 KL Sentral → Pasar Seni` |
| `origin` | start point | `KL Sentral` |
| `destination` | end point | `Pasar Seni` |
| `priceRM` | fare in ringgit, number only | `1.00` |
| `stops` | stops in order, separated by `\|` | `KL Sentral \| Muzium Negara \| Pasar Seni` |
| `firstBus` | first departure, 24h | `06:00` |
| `lastBus` | last departure, 24h | `23:30` |
| `frequencyMinutes` | how often it runs, minutes | `15` |
| `verified` | `true` once the details are checked | `false` |

`\|` means the pipe character `|`. Quote a value with `"…"` only if it contains a comma.

## Steps

1. Open `data/routes.csv` in Excel / Google Sheets / a text editor.
2. Replace a sample row with real details, or add new rows at the end.
3. Set `verified` to `true` for rows you have checked against a real source.
4. Save as CSV (UTF-8, comma separated).
5. Run:

   ```
   npm run routes:import
   ```

6. Check the output: `Wrote N routes to src/routes.js (X verified, Y sample)`.
7. `npm run dev` to look at it, then commit and push (Vercel redeploys).

## Rules

- Sample rows stay labelled **Sample** on the card; verified rows are not.
- Only set `verified = true` if the stops, fare, and times are from a real source you trust.
- Do not copy data out of Google Maps and mark it verified — that is their data.
- If a value is unknown, do not invent it; leave the row as sample until you know it.
- Areas: an unknown area name simply becomes a new option in the area filter.
