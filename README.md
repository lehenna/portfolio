# LEHENNA

```text
STATUS  // personal portfolio
STACK   // Astro · TypeScript · Tailwind · Sillar UI
FOCUS   // simple code, systems that hold up
ORIGIN  // Mexico
```

Portfolio of **Alexis González** — Full Stack Developer.

Clean design, strict typing and zero theater. If something can be read in 30 seconds
and maintained in six months, it goes in. If not, it is surplus.

---

## What this is

A landing page / technical dossier in Astro:

- ES / EN
- system, light or dark theme
- a seasonal ambiance that restyles the whole page (sakura, summer, autumn, Halloween, Christmas, winter): by date,
  picked by the visitor, or none
- sounds you can turn off or make louder or quieter
- content centralized in `src/data/config.ts`

It is not a generic template. It is my cover letter.

---

## Getting started

Needs Node 26 (`.node-version`) and pnpm 12 (`packageManager`).

```bash
pnpm install
pnpm dev
```

| Command         | What it does                   |
| --------------- | ------------------------------ |
| `pnpm dev`      | Dev server (`localhost:4321`)  |
| `pnpm build`    | Production build → `dist/`     |
| `pnpm preview`  | Preview of the build           |

> In this repository the background dev server is managed with `astro dev --background`
> (see `AGENTS.md`).

---

## Structure

```text
src/
├── components/          # UI + seasonal atmosphere
│   └── seasonal/        # SVG props, hero art per season
├── data/                # config.ts = source of truth for the content
├── layouts/
├── lib/season/          # atmosphere detection + runtime
├── pages/               # / and /en
└── styles/              # global + Sillar UI theme + season styles
```

Edit texts, projects and social links in **`src/data/config.ts`**.  
Do not hardcode copy in components if you can avoid it.

---

## Sillar UI

The buttons, filters, theme and ambiance menu, sound settings, back-to-top button and reveal on scroll come from
[Sillar UI](https://github.com/lehenna/sillarui) (`@sillarui/*`). My palette is expressed in its tokens in
`src/styles/sillar-theme.css`.

Each component is imported by its file (`@sillarui/astro/Button.astro`): the package index puts the scripts of
every component into the page.

---

## Deployment

A push to `main` publishes the site on GitHub Pages ([lehenna.com](https://lehenna.com)). Settings, DNS and
rollback: [`docs/deploy.md`](./docs/deploy.md).

---

## Seasonal atmosphere

It is resolved before the first paint from the date (northern hemisphere).  
Holidays win over the season. The menu in the navbar picks the theme and the ambiance, and remembers them.

Manual preview:

```text
/?atmosphere=spring
/?atmosphere=summer
/?atmosphere=autumn
/?atmosphere=halloween
/?atmosphere=christmas
/?atmosphere=winter
/?atmosphere=none
```

---

## Principles

1. **Simplicity over complexity**
2. Early returns, clear names, small components
3. Reuse before inventing
4. Minimal comments — the code should speak for itself
5. If the design does not ask for it, do not build it

---

## License

See [`LICENSE`](./LICENSE).

You may read the code to learn.  
Do not copy the portfolio and call it yours. Asking for permission costs less than explaining later.

---

## Contact

- **mail** → [hello@lehenna.com](mailto:hello@lehenna.com)
- **github** → [github.com/lehenna](https://github.com/lehenna)

```text
// end of dossier
```
