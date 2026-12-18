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

Pictures are keyed by `id` in `index.tsx`: `LEADER_PHOTOS` (headshots) and `LEADER_LOGOS` (previous-experience logo strips).

## Sections
1. **Hero** — eyebrow "Our Leadership", H1 with accent "Should Be Simple", lead paragraph. Stats panel "Outcomes Our Partners See": four stats that count up (700ms delay, 1600ms ease-out), the last one with a Trustpilot link and an italic tagline under the stars.
2. **Team grid** — H2 "Meet the PHIL Leadership Team". One card per leader: photo, name, title (line breaks in `title` show on the card), logo strip, LinkedIn link. On hover or keyboard focus (720px and wider) the card lifts and shows a bio preview. All preview bios share one font size, the largest at which every bio fits (16px down to 10px).
3. **Bio modal** — opens on card click, Enter or Space. Photo, "n of 15" counter, name, title, logo strip, full bio, LinkedIn link, previous/next buttons. Escape closes; arrow keys step. Body scroll is locked while open.
4. **CTA** — "Experience An Outcomes-Based Partnership", "Book Demo" → `/demo/`.

## Responsive
- Team grid: 4 columns, 3 below 900px, 2 below 620px; gap 14px below 720px.
- Below 720px: no hover preview, full-screen modal with a 4:3 photo, tighter hero and CTA padding.

## Assets
- `assets/<id>.png` — headshots for all 15 leaders, from the design export.
- `assets/<id>-logos.png` — previous-experience logo strips for 12 leaders, cropped to the logos with a transparent background. Cards show them at their own height; the modal shows them 36px tall.
- `assets/deepak-{shutterfly,ebay,oracle}.png` — Deepak's logos as separate files, sized per logo as in the design (`LEADER_LOGO_FILES`).
- `assets/kaleo-logo.png` — the Kaléo logo as a separate file for Allison and Lirys, 22px tall as in the design (`LEADER_LOGO_FILES`). The design export's other separate logo files are damaged, so those leaders keep their strips.

## Deviation log

| What changed | Design value | Implementation value | Why |
|---|---|---|---|
| Announcement banner, header, footer | Inline in design | Shared Layout | Site-level layout |
| Hover mode / stats style props | Editor toggles | Fixed to "Bio preview" and "Foliage panel" (design defaults) | Design-tool options only |
| Hover state | JS mouse enter/leave | CSS `:hover` / `:focus-visible` | Same effect without state |
| Internal links | `https://phil.us/demo/` | `/demo/` | Internal links are relative |
| Container | `max-width:1300px` wrapper | `xl-container` | Site standard |
| CTA padding | `96px 40px` | `100px 0` (64px / 44px on small screens) | Site section spacing rule |
