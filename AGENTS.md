# Rules for working on the portfolio

LEHENNA's personal site (ES/EN): Astro, Tailwind and [Sillar UI](https://github.com/lehenna/sillarui). These rules apply to every change, by a person or an agent. 

Read [docs/standards.md](docs/standards.md) (shared base: code, architecture, design, experience, git and how
Claude's agents work) and [docs/map.md](docs/map.md) (where things are). This file holds what is particular to this
project and **wins over the base**.

## Code

- One component per screen section. Add content in `src/data/config.ts`, not by editing markup or growing a `switch`:
  a new project is an entry there plus its images in `public/`.
- Components receive data; they do not reach into each other.

### Reuse, never duplicate

- Primitives and behaviors come from Sillar UI (`@sillarui/*`), imported by file (`@sillarui/astro/Button.astro`), never from the package index.
- If Sillar UI lacks something or has a bug, fix it there and publish a version; ask the owner first. Do not patch or copy it here.
- Sillar UI's tokens follow this site's palette, in `src/styles/sillar-theme.css`.

### Performance

- Ship client code only where something needs it.
- No work on every frame or scroll that can be avoided.
- Images are saved at the size they are shown at most (1440 × 900 for screenshots), compressed, and loaded lazily below the fold.

### Language

Every visible text and accessible name exists in both `es` and `en`, in the same change.

## UI and UX

Follow Sillar UI's [UI rules](https://github.com/lehenna/sillarui/blob/main/docs/ui-rules.md).

Sounds and ripple keep Sillar UI's defaults (on, medium volume). Visitors turn sounds off or change the volume in the
navbar (`SoundSettings.astro`).

## Projects

- A project's screenshot, link and description match what its repository publishes today. Check its README before editing them.
- Take screenshots from the live website or its demo, never with real data.
- A replaced screenshot gets a new file name, so no browser keeps showing the old one.

## Theme

- **Concept:** a workshop notebook that changes with the seasons.
- **Motif:** the leaf of the season. The season takes the leading role in the page, without getting in the way of reading.
- **Palette:** ink and paper with a blue accent (`--color-lena`), in `src/styles/global.css`, mapped to Sillar in
  `src/styles/sillar-theme.css`; light and dark.
- A theme never changes the wording of errors, confirmations or security messages.

## Differences from the base

- **Tailwind** is used here, next to Sillar UI.
- Texts live in `src/data/config.ts` in `es` and `en`, not in translation keys.
- **A push to `main` publishes the site** ([docs/deploy.md](docs/deploy.md)).

## Before committing

```sh
node scripts/check-standards.mjs   # shared rules: commits, versions, language, styling, lint
pnpm build
```

## Development

Start the dev server in background mode with `astro dev --background`; manage it with `astro dev stop`, `status` and `logs`. Astro documentation: https://docs.astro.build
