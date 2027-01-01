# Map

Where things are. Rules: [AGENTS.md](../AGENTS.md) and [standards.md](standards.md).

LEHENNA's personal site, static and bilingual (ES at `/`, EN at `/en/`). Astro, TypeScript strict, Tailwind, Sillar UI,
pnpm. All content lives in one data file.

## Tree

```text
src/
  pages/                 index.astro (es), en/index.astro (en)
  layouts/Layout.astro   head (theme and season set before paint), Sillar imports, seasonal layer, sounds and ripple
  components/            one component per section; seasonal/ and offrecord/ sub-parts
  data/config.ts         source of truth: profile, projects, skills, texts es/en
  data/portfolio.ts      merges the per-language fields
  lib/season/            seasons: date rules, head script, leaf shapes, particles, runtime
  lib/projects/          project scroller logic
  lib/legacy-anchors.ts  sends the old Spanish section hashes to the English ones
  styles/                global.css (entry), sillar-theme.css (palette), one file per area
public/                  screenshots, favicon, portrait
docs/deploy.md           GitHub Pages, domain, rollback
```

## I want to… → touch

| Change | Touch |
|---|---|
| Text, project, skill, certificate, experience | `src/data/config.ts` |
| Add or change a section | `src/components/PortfolioPage.astro` and the section component |
| Head, theme script, Sillar wiring | `src/layouts/Layout.astro` |
| Theme and ambiance dropdown | `src/components/AppearanceMenu.astro`; its texts in `ui` of `src/data/config.ts` |
| Sound switch and volume | `src/components/SoundSettings.astro` |
| Palette | `src/styles/sillar-theme.css` |
| Season dates and `?atmosphere=` precedence | Sillar UI's `detectSeason`, `src/lib/season/detect.ts`, `resolve.ts`, `head.ts` |
| A season's colors, borders, title motif | `src/styles/seasons.css` (tokens per `html[data-atmosphere]`) |
| A season's leaf | `src/lib/season/leaves.ts` |
| A season's hero art | `src/components/seasonal/canopy/<Season>.astro`, `src/styles/season-canopy.css` |
| Background props, particles, lights | `src/components/SeasonalAtmosphere.astro`, `src/components/seasonal/props/`, `src/styles/seasonal-atmosphere.css`, `src/lib/season/meta.ts`, `runtime.ts` |
| Project cards | `src/components/Projects.astro`, `src/lib/projects/scroller.ts` |
| Project screenshot | `public/<new-name>.jpg`, referenced from `src/data/config.ts` |

## Commands

```sh
pnpm install
pnpm dev       # agents: astro dev --background, then astro dev stop|status|logs
pnpm build     # plus node scripts/check-standards.mjs
pnpm preview
```

## Gotchas

- A push to `main` publishes the live site.
- The custom domain is set in the Pages settings; there is no `CNAME` file.
- `dist/` and `.astro/` are generated and ignored.

## Standards and releases

`scripts/check-standards.mjs` (configured in `scripts/standards.json`) enforces [standards.md](standards.md): run by
`.github/workflows/standards.yml` and the `.githooks/commit-msg` hook. Publishing: [releasing.md](releasing.md).
