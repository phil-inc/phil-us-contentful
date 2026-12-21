# SPEC — /leadership (Leadership Team)

## Scope
Static page that replaces the Contentful-driven leadership page. The Contentful entry (slug `leadership`) is skipped in `handleRegularPage` (`src/strategies/GenerateMainPages.ts`).

## Route
`/leadership`

## SEO
- Title: "Meet the PHIL Leadership Team | Medication Access Experts" (written from the page copy; the design has no usable `<title>`)
- Description: "PHIL began with a patient and a mission to simplify medication access. Meet the leaders across pharma, health tech, and operations who guide PHIL today."

## Layout
Shared Layout (header + footer).

## Data shape
`_data.ts`:
- `LEADERSHIP_STATS: LeadershipStat[]` — `{ value, suffix, label }`. The Trustpilot value comes from `constants/trustpilot`.
- `LEADERS: Leader[]` — `{ id, name, title, bio, linkedIn }`, in display order.

Pictures are keyed by `id` in `index.tsx`: `LEADER_PHOTOS` (headshots) and `LEADER_LOGO_SLUGS` (previous-experience logos, keys into `LOGOS`).

## Sections
1. **Hero** — eyebrow "Our Leadership", H1 with accent "Should Be Simple", lead paragraph. Stats panel "Outcomes Our Partners See": four stats that count up (700ms delay, 1600ms ease-out), the last one with a Trustpilot link and an italic tagline under the stars.
2. **Team grid** — H2 "Meet the PHIL Leadership Team". One card per leader: photo, name, title (line breaks in `title` show on the card), previous-experience logos in one row, LinkedIn link. On hover or keyboard focus (720px and wider) the card lifts and shows a bio preview. All preview bios share one font size, the largest at which every bio fits (16px down to 10px).
3. **Bio modal** — opens on card click, Enter or Space. Photo, "n of 15" counter, name, title, logos, full bio, LinkedIn link, previous/next buttons. Escape closes; arrow keys step. Body scroll is locked while open.
4. **CTA** — "Experience An Outcomes-Based Partnership", "Book Demo" → `/demo/`.

## Responsive
- Team grid: 4 columns, 3 below 1000px, 2 below 760px, 1 below 560px (photo left, details right, logos 0.9x); gap 14px below 720px.
- Below 720px: no hover preview, full-screen modal with a 4:3 photo, tighter hero and CTA padding.

## Assets
- `assets/<id>.png` — headshots for all 15 leaders, from the design export.
- `assets/logos/<slug>.png` — 30 company logos from the design export (`Leadership - Leadership.html` on MRTG-1481). Card height per logo comes from the design's `LOGO_REGISTRY`; the modal shows 1.5x. Logos taller than 150px were downscaled to 150px.

## Deviation log

| What changed | Design value | Implementation value | Why |
|---|---|---|---|
| Announcement banner, header, footer | Inline in design | Shared Layout | Site-level layout |
| Hover mode / stats style props | Editor toggles | Fixed to "Bio preview" and "Foliage panel" (design defaults) | Design-tool options only |
| Hover state | JS mouse enter/leave | CSS `:hover` / `:focus-visible` | Same effect without state |
| Internal links | `https://phil.us/demo/` | `/demo/` | Internal links are relative |
| Container | `max-width:1300px` wrapper | `xl-container` | Site standard |
| CTA padding | `96px 40px` | `100px 0` (64px / 44px on small screens) | Site section spacing rule |
| `ryan` logos | Juiced Bikes, Perch, Wayfair | Perch, Wayfair | The design exports have no Juiced Bikes logo file; add it first in `LEADER_LOGO_SLUGS.ryan` when the asset is available |
