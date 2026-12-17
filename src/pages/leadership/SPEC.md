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
1. **Hero** — eyebrow "Our Leadership", H1 with accent "Should Be Simple", lead paragraph. Stats panel "Outcomes Our Partners See": four stats that count up (700ms delay, 1600ms ease-out), the last one with a Trustpilot link.
2. **Team grid** — H2 "Meet the PHIL Leadership Team". One card per leader: photo, name, title, logo strip, LinkedIn link. On hover or keyboard focus (720px and wider) the card lifts and shows a bio preview. All preview bios share one font size, the largest at which every bio fits (16px down to 10px).
3. **Bio modal** — opens on card click, Enter or Space. Photo, "n of 15" counter, name, title, logo strip, full bio, LinkedIn link, previous/next buttons. Escape closes; arrow keys step. Body scroll is locked while open.
4. **CTA** — "Talk to Our Team", "Book Demo" → `/demo/`, "Join Our Team →" → `/careers/`.

## Responsive
- Team grid: 4 columns, 3 below 900px, 2 below 620px; gap 14px below 720px.
- Below 720px: no hover preview, full-screen modal with a 4:3 photo, tighter hero and CTA padding.

## Assets
`assets/<id>-logos.png` — previous-experience logo strips for 13 leaders: allison, deepak, dhananjay, josh, justin, lirys, maria, peggy, peter, puran, robert, ryan, sahil.

Not in the repo (the copies in the design export are damaged):
- All 15 headshots. Each photo slot shows the leader's initials until a headshot is added to `assets/` and to `LEADER_PHOTOS`.
- The logo strips for chander and sean. These cards show no strip until one is added to `LEADER_LOGOS`.

## Deviation log

| What changed | Design value | Implementation value | Why |
|---|---|---|---|
| Announcement banner, header, footer | Inline in design | Shared Layout | Site-level layout |
| Headshots | `assets/team/<id>.png` | Initials monogram | Design pictures are damaged |
| Deepak logos | Three separate logo files (Shutterfly, eBay, Oracle) | `deepak-logos.png` strip | Separate logo files are damaged |
| Chander and Sean logos | Logo strip | No strip | Design pictures are damaged |
| Hover mode / stats style props | Editor toggles | Fixed to "Bio preview" and "Foliage panel" (design defaults) | Design-tool options only |
| Hover state | JS mouse enter/leave | CSS `:hover` / `:focus-visible` | Same effect without state |
| Internal links | `https://phil.us/demo/`, `https://phil.us/careers/` | `/demo/`, `/careers/` | Internal links are relative |
| Container | `max-width:1300px` wrapper | `xl-container` | Site standard |
| CTA padding | `96px 40px` | `100px 0` (64px / 44px on small screens) | Site section spacing rule |
