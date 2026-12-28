# OutcomesBanner — SPEC

## Scope
Shared component. Replaces the stat band card on `/solution/hub/`, and is added to `/approach/` after the hero. Home (`/`) keeps its own full-width outcomes banner with the same figures.

## Content
Hardcoded in `OutcomesBanner.tsx` (same on every page):
- 2x+ Patient Starts, 3.5x+ Refill Adherence, 3x+ Gross-to-Net Performance — each "vs. Traditional Channels"
- Patient Satisfaction Score from `TRUSTPILOT_SCORE` (`src/constants/trustpilot.ts`), a Trustpilot widget and a tagline

## Behavior
- Figures count up from 0 once (1.8s, ease-out cubic) when 40% of the banner is in view.
- `prefers-reduced-motion: reduce` shows the final figures at once.
- The real figures are in `VisuallyHidden` text; the animated digits are `aria-hidden` and `data-llms-skip`.
- Trustpilot: appends the bootstrap script if no page has, then calls `loadFromElement` on its own widget when `window.Trustpilot` is ready, and sets `data-initialized` so page loaders skip it.

## Styling hook
- `--outcomes-band-background` overrides the green band behind the top of the card. `/solution/hub/` sets it on phones to match its head bar.

## Responsive
- Desktop: 4 columns (1 / 1 / 1.25 / 1.45 fr) with vertical dividers.
- ≤ `$phil-breakpoint-lg`: 2 columns (2x2). ≤ `$phil-breakpoint-xs`: still 2x2, with smaller figures, tighter padding and wrapping labels.

## Deviation Log

| What changed | Design value | Implementation value | Why |
|---|---|---|---|
| Column breakpoints | Card width ≥1180px → 4 cols, ≥600px → 2 cols (ResizeObserver) | Viewport media queries at `$phil-breakpoint-lg` and `$phil-breakpoint-xs` | Repo breakpoint variables; CSS instead of JS measuring |
| Replay prop | Optional replay on re-entry | Plays once | Design default is off |
