# Blog — archived 16 December 2026

Discontinued for now at General's order; not deleted. These files sit outside
`src/pages/`, so Astro does not route or build them.

## To revive

1. Move this folder back: `src/_archived/blog/` → `src/pages/blog/`
   (the `../../layouts/BaseLayout.astro` imports already match that depth).
2. Re-add the Blog nav entry in `src/components/Header.astro` and in the
   standalone navs: `src/pages/current-horoscope.astro`,
   `src/pages/birth-chart.astro`,
   `src/pages/practice/sandbox-pandora-detailed-overview.astro`.
3. Optionally restore the "From the Blog" highlight card on
   `src/pages/index.astro` (the `.blog-highlight` style remains in
   `src/styles/global.css`).
4. `npm run build` — page count returns from 12 to 15.
