# /careers/ — Careers Page

## Scope

Code-driven page. It replaces the Contentful "Careers" page and keeps the same layout and look.
`handleRegularPage` in `src/strategies/GenerateMainPages.ts` skips the Contentful `careers` slug.

## Route

`/careers/` → `src/pages/careers/index.tsx`.

## SEO

- Title: `Careers - Join the Phil Team`
- Description: `We are a rapidly growing team changing the specialty pharmaceutical industry. View a list of open roles at Phil and apply to join our team.`
- Share image: `static/images/careers-og.webp` (1200x630 crop of the hero image).
- The `Head` export also loads the HubSpot forms script (`//js.hsforms.net/forms/embed/v2.js`).

## Layout

Shared `src/layouts/Layout` around `components/career/CareerSection`:

- Left column: "Careers at Phil" `<h1>`, then the job listings grouped by department (`CareerArticle` rows).
  A loader shows until the feed responds.
- Right column: the hero image `src/assets/images/careers-hero.png`, aligned to the wall
  (`canShowHeroAssetAtSideWall`). It shows only when the feed returns at least one job.

## Data

Job listings come live from the jobs feed (`GATSBY_CAREER_LISTING_URI`, else `CAREER_LISTING_URL` in
`constants/api`), grouped by `department`. The listings are managed in Ashby, not in this repo.
