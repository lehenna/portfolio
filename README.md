# LEHENNA

```text
STATUS  // personal portfolio
STACK   // Astro · TypeScript · Tailwind · Sillar UI
FOCUS   // código simple, sistemas que aguantan
ORIGIN  // México
```

Portfolio de **Alexis González** — Full Stack Developer.

Diseño limpio, tipado estricto y cero teatro. Si algo se puede leer en 30 segundos
y mantener en seis meses, va. Si no, sobra.

---

## Qué es esto

Una landing / dossier técnico en Astro:

- ES / EN
- tema claro / oscuro
- atmósfera estacional automática (sakura, verano, otoño, Halloween, Navidad, invierno)
- contenido centralizado en `src/data/config.ts`

No es un template genérico. Es mi carta de presentación.

---

## Arranque

```bash
pnpm install
pnpm dev
```

| Comando         | Qué hace                          |
| --------------- | --------------------------------- |
| `pnpm dev`      | Dev server (`localhost:4321`)     |
| `pnpm build`    | Build de producción → `dist/`     |
| `pnpm preview`  | Preview del build                 |

> En este repo el dev server en background se maneja con `astro dev --background`
> (ver `AGENTS.md`).

---

## Estructura

```text
src/
├── components/          # UI + atmósfera estacional
│   └── seasonal/        # props SVG reutilizables
├── data/                # config.ts = fuente de verdad del contenido
├── layouts/
├── lib/season/          # detección + runtime de atmósfera
├── pages/               # / y /en
└── styles/              # global + tema de Sillar UI + seasonal-atmosphere
```

Edita textos, proyectos y redes en **`src/data/config.ts`**.  
No hardcodees copy en los componentes si puedes evitarlo.

---

## Sillar UI

Los botones, los filtros, el tema claro/oscuro, el botón de volver arriba y la aparición al hacer scroll
vienen de [Sillar UI](https://github.com/lehenna/sillarui) (`@sillarui/*`). Mi paleta se expresa en sus tokens en
`src/styles/sillar-theme.css`.

Se importa cada componente por su archivo (`@sillarui/astro/Button.astro`): el índice del paquete mete en la
página los scripts de todos los componentes.

---

## Despliegue

Un push a `main` publica el sitio en GitHub Pages ([lehenna.com](https://lehenna.com)). Ajustes, DNS y
rollback: [`docs/deploy.md`](./docs/deploy.md).

---

## Atmósfera estacional

Se resuelve en cliente según la fecha (hemisferio norte).  
Festividades ganan a la estación.

Preview manual:

```text
/?atmosphere=spring
/?atmosphere=summer
/?atmosphere=autumn
/?atmosphere=halloween
/?atmosphere=christmas
/?atmosphere=winter
```

---

## Principios

1. **Simplicidad sobre complejidad**
2. Early returns, nombres claros, componentes chicos
3. Reutilizar antes de inventar
4. Comentarios mínimos — el código debe hablar solo
5. Si el diseño no lo pide, no lo construyas

---

## Licencia

Ver [`LICENSE`](./LICENSE).

Puedes mirar el código para aprender.  
No copies el portfolio y digas que es tuyo. Pedir permiso cuesta menos que explicar después.

---

## Contacto

- **mail** → [hello@lehenna.com](mailto:hello@lehenna.com)
- **github** → [github.com/lehenna](https://github.com/lehenna)

```text
// fin del dossier
```
