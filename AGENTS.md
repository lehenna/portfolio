# Rules for working on the portfolio

LEHENNA's personal site (ES/EN): Astro, Tailwind and [Sillar](https://github.com/lehenna/sillar). These rules apply to every change, by a person or an agent. They follow the ones in Sillar and Blobgate.

## Code

### SOLID, always

- **Single responsibility:** one reason to change per file and component. One component per screen section.
- **Open/closed:** add content in `src/data/config.ts`, not by editing markup or growing a `switch`.
- **Liskov substitution:** a component accepts what the element it renders accepts.
- **Interface segregation:** small props.
- **Dependency inversion:** components receive data; they do not reach into each other.

### Reuse, never duplicate

- Search before writing. A second copy is a bug: extract it before committing.
- Primitives and behaviors come from Sillar (`@lehenna/*`), imported by file (`@lehenna/astro/Button.astro`), never from the package index.
- If Sillar lacks something or has a bug, fix it there and publish a version; ask the owner first. Do not patch or copy it here.
- Sillar's tokens follow this site's palette, in `src/styles/sillar-theme.css`.

### Early returns and negated guards

Check what is wrong first, return, and leave the main path unindented. No `else` after `return`, no nested `if` when two guards do, no chained ternaries.

### Do not over-build

No abstraction without a current use.

### Language

Identifiers and documentation are in English. Code comments are in Spanish and explain why, not what. Every visible text exists in both `es` and `en`, in the same change.

## UI and UX

Follow Sillar's [UI rules](https://github.com/lehenna/sillar/blob/main/docs/ui-rules.md). For this site in particular:

- Content is in the server-rendered HTML; client code only where something needs it.
- Motion animates `transform` and `opacity`, and respects `prefers-reduced-motion`.
- Color never carries meaning alone; every control has a name and visible focus.

## Commits and branches

`type(scope): short description`, imperative, lowercase, in English: `feat`, `add`, `fix`, `refactor`, `delete`, `docs`, `test`, `chore`.

- One logical change per commit, and a clean history: fold fixups in before they reach `main`.
- A new version is committed as `chore(release): new version <version>`.
- No `Co-Authored-By` lines and no session or tool links. Author and committer are the owner.
- Work happens on a branch. **A push to `main` publishes the site** on GitHub Pages ([docs/deploy.md](docs/deploy.md)): no merge, push or tag without the owner asking.
- Never ask for secrets in a chat, print them or commit them.

## Before committing

```sh
pnpm build
```

## Development

Start the dev server in background mode with `astro dev --background`; manage it with `astro dev stop`, `status` and `logs`. Astro documentation: https://docs.astro.build
