# Rules for working on the portfolio

LEHENNA's personal site (ES/EN): Astro, Tailwind and [Sillar UI](https://github.com/lehenna/sillarui). These rules apply to every change, by a person or an agent. They follow the ones in Sillar UI, Blobgate and Dársena.

## Code

### SOLID, always

- **Single responsibility:** one reason to change per file and component. One component per screen section.
- **Open/closed:** add content in `src/data/config.ts`, not by editing markup or growing a `switch`. A new project is an entry there plus its images in `public/`.
- **Liskov substitution:** a component accepts what the element it renders accepts.
- **Interface segregation:** small props.
- **Dependency inversion:** components receive data; they do not reach into each other.

### Reuse, never duplicate

- Search before writing. A second copy is a bug: extract it before committing.
- Primitives and behaviors come from Sillar UI (`@sillarui/*`), imported by file (`@sillarui/astro/Button.astro`), never from the package index.
- If Sillar UI lacks something or has a bug, fix it there and publish a version; ask the owner first. Do not patch or copy it here.
- Sillar UI's tokens follow this site's palette, in `src/styles/sillar-theme.css`.

### Early returns and negated guards

Check what is wrong first, return, and leave the main path unindented. No `else` after `return`, no nested `if` when two guards do, no chained ternaries.

### Simple and decoupled

The most direct solution, with clean names and short functions. A change in one piece stays in that piece. No abstraction without a current use.

### Performance

- Ship client code only where something needs it.
- No work on every frame or scroll that can be avoided.
- Images are saved at the size they are shown at most (1440 × 900 for screenshots), compressed, and loaded lazily below the fold.

### Language

Identifiers and documentation are in English. Code comments are in Spanish and explain why, not what. Every visible text and accessible name exists in both `es` and `en`, in the same change, and comes from `src/data/config.ts`.

## UI and UX

Follow Sillar UI's [UI rules](https://github.com/lehenna/sillarui/blob/main/docs/ui-rules.md). For this site in particular:

- Content is in the server-rendered HTML; client code only where something needs it.
- Motion animates `transform` and `opacity`, and respects `prefers-reduced-motion`.
- Color never carries meaning alone; every control has a name, works with the keyboard and shows focus.
- The site is silent: Sillar UI's sounds and ripple stay off.

## Projects

- A project's screenshot, link and description match what its repository publishes today. Check its README before editing them.
- Take screenshots from the live website or its demo, never with real data.
- A replaced screenshot gets a new file name, so no browser keeps showing the old one.

## Commits and branches

`type(scope): short description`, imperative, lowercase, in English: `feat`, `add`, `fix`, `refactor`, `delete`, `docs`, `test`, `chore`.

- One logical change per commit, and a clean history: fold fixups in before they reach `main`.
- A new version is committed as `chore(release): new version <version>`.
- Never rewrite `main` or a published tag without the owner asking.
- No `Co-Authored-By` lines and no session or tool links. Author and committer are the owner.
- Work happens on a branch. **A push to `main` publishes the site** on GitHub Pages ([docs/deploy.md](docs/deploy.md)): no merge, push or tag without the owner asking.
- Never ask for secrets in a chat, print them or commit them.

## Before committing

```sh
pnpm build
```

## Development

Start the dev server in background mode with `astro dev --background`; manage it with `astro dev stop`, `status` and `logs`. Astro documentation: https://docs.astro.build
