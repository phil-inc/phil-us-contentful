# SPEC: /company (About Us)

## Scope
New static page, no Contentful. Replaces the Contentful `company` entry, which `handleRegularPage`
in `src/strategies/GenerateMainPages.ts` now skips.

## Route
`/company/`

## SEO
- Title: "About PHIL | Simplifying Medication Access for All" (written from the page copy; the design has no usable `<title>`)
- Description: "PHIL helps pharma brands of every size make it easier for patients to access, afford, and adhere to their prescribed treatment, always putting patients first." (written from the page copy)

## Layout
Shared `Layout` (site navbar + footer).

## Data
`_data.ts` holds the content arrays: `VALUES`, `STATS`, `TRUSTPILOT_STAT` (score from `constants/trustpilot`),
`TEAM`, `STORY`, `PILLARS`, `TESTIMONIALS`, `LIFE_TILES`. Investor logos and hero orbits are defined in `index.tsx`.
The page query `CompanyLeadershipPhotos` reads the team portraits from the Contentful "Leadership" page; a member with no match shows an empty circle.

## Sections
1. **Hero** — eyebrow "About PHIL", H1, lead, "Book Demo" → `/demo/`. Animated ring graphic (orbiting dots, ripples, breathing discs). "We Believe In" row of 4 values with hover state (bar fills up to the hovered value, number scales).
2. **Outcomes** — green band, 4 count-up stats; the last shows the Trustpilot score with a stars link to the Trustpilot profile.
3. **Leadership** — H2 "Meet the Team Behind the Mission", team carousel (auto-drifts on a loop on wide screens, pauses on hover; arrows on ≤899px), "Meet Our Leadership Team" → `/leadership/`.
4. **What We Do** — H2, Problem / Mission / Platform story, YouTube `UUaMXEu4fII` (muted autoplay), compliance text + SOC / HIPAA / LegitScript badges, Access / Affordability / Adherence cards joined by animated dashed connectors to a "Powering Every Step" bar, "See How It Works" → `/approach/`.
5. **Testimonials** — pharma (featured green card), patient, provider quotes; Trustpilot widget below.
6. **Life at PHIL** — tile grid of 5 photo circles and 3 brand-colour dots, copy, "Explore Open Roles" → `/careers/`. The 6 team photos rotate through the 5 photo circles: every 3.2s one circle crossfades to the photo not on screen.
7. **Select Investors** — logo row.
8. **Closing CTA** — "Ready to Simplify Access for Your Brand?", "Book Demo" → `/demo/`.

## Interactivity
- Reveal: `[data-reveal]` blocks fade up once on entering the viewport, staggered by sibling index.
- Count-up: stats count from 0 on first view (1.8s ease-out).
- Life at PHIL rotation: every 3.2s the next photo circle (order 1, 3, 5, 2, 4) swaps to the spare photo with a 0.9s fade.
- All motion is off under `prefers-reduced-motion: reduce`, including the photo rotation (the first 5 photos stay put).

## Responsive
Design breakpoints: ≥1000px two-column What We Do grid and 3-up cards; ≤899px small hero ring above the copy, team arrows, no carousel drift, side connectors gain middle ticks.

## Assets
- `assets/hero-mark.png` — PHIL mark in the hero ring centre
- `assets/life-1.jpg` … `assets/life-6.jpg` — Life at PHIL team photos (640×640), from the MRTG-1480 Jira attachments
- `assets/investor-crosslink.svg`, `assets/investor-greatpoint.svg`, `assets/investor-tarsadia.svg`, `assets/investor-uncork.svg` — investor logos
- `/img/investors/Eniac.png`, `/img/soc.png`, `/img/hipaa-compliant.svg` — existing files in `static/`
- LegitScript seal — linked by URL from `static.legitscript.com`

## Deviations from design

| What changed | Design value | Implementation value | Why |
|---|---|---|---|
| Design variants | Prop toggles for hero, outcomes, What We Do and testimonial layouts | Default variant of each only | The defaults are the design as shipped |
| Team portraits | Photo per team member from the export | Photo from the Contentful "Leadership" page (the one serving `/leadership/`), matched to `TEAM` by `heading` | The portraits in the export are damaged and do not decode; this keeps both pages on the same photos |
| Life at PHIL rotation timing | Rotating photos (exact timing not re-checked against the export) | One circle changes every 3.2s, 0.9s fade | Photos were supplied after the export; timing chosen to keep the motion calm |
| Eniac Ventures logo | SVG from the export | `static/img/investors/Eniac.png` | The exported SVG is damaged |
| Warburg Pincus logo | SVG from the export | Omitted | The exported SVG is damaged and the repo has no copy |
| Video poster | Poster image + play button | Not used | The design's default state already shows the playing iframe |
| Container | Custom 1300px wrap | `xl-container` | Site standard |
| Fonts | `@font-face` from the export | Raleway/Lato already loaded by Layout | Fonts load globally |
| Internal links | Absolute `https://phil.us/...` | Relative paths | Site convention |
| Hero animations | Web Animations API from script | CSS keyframes | Same motion, no script |
