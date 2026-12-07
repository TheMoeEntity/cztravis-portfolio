# CZ.Travis portfolio

Portfolio for CZ.Travis: graphic and motion design, and films in the making.
Built with Next.js (App Router), TypeScript and Tailwind CSS v4. Content comes
from Sanity (Phase 1). The design source is the Figma file "cz.travis Portfolio".

## Getting started

Requires Node 22+ and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Scripts

| Command          | What it does                                                   |
| ---------------- | -------------------------------------------------------------- |
| `pnpm dev`       | Start the dev server                                           |
| `pnpm build`     | Production build (fails if environment variables are invalid)  |
| `pnpm lint`      | ESLint, including the architecture boundary rules              |
| `pnpm typecheck` | Generate route types, then type-check                          |
| `pnpm format`    | Format with Prettier (Tailwind classes are sorted)             |
| `pnpm test`      | Unit tests (Vitest)                                            |
| `pnpm check`     | Lint, typecheck, format check and tests: the same checks as CI |

## Project structure

Code is grouped by feature, not by file type. A file's location answers
"where does this live?" without a debate.

```
src/
  app/          Routing only. Pages are thin: they fetch and render a feature view.
  features/     Business modules (work, brands, film, notes, about, contact). Each holds
                its own components/, hooks/, services/, actions/, utils/ and types.ts.
  components/   UI reused across features: ui/, layout/, shared/.
  hooks/        Hooks used across the whole app.
  lib/          Shared setup (clients, env) and generic helpers in lib/utils/*Utils.ts.
  types/        Shared types.
  constants/    Fixed values (routes, navigation, site defaults). Nothing hard-coded.
  styles/       globals.css (design tokens) and fonts.ts.
```

Rules, enforced by ESLint (`eslint-plugin-boundaries`), so breaking one fails CI:

- Dependencies flow one way: `app → features → components · hooks · lib → constants · types`.
- **Features never import from each other.** When a page needs several features, its `page.tsx` combines them.
- `types/` may use `import type` from other layers, but never runtime code.
- Every file in `src/` must belong to one of the folders above.

DRY conventions:

- Types are never defined inline. A type used by one feature goes in that feature's
  `types.ts`. Once a second feature needs it, move it to `src/types/`.
- Generic helpers go in `lib/utils/*Utils.ts`. A helper only one feature uses goes in
  `features/<name>/utils/`. If it turns out to be generic, move it to lib.
- File names say what the file does (`brandService.ts`, `useVideoPlayer.ts`), never
  `helpers.ts`, `data.ts` or `misc.ts`.
- Don't create empty folders "for later".

## Design tokens

`src/styles/globals.css` is the single source of truth. The token names follow the
Figma variable names:

- Colours: `bg`, `surface`, `line`, `tan`, `ink`, `ink-muted`, `muted-01`.
- Display type: `text-display-2xs` up to `text-display-2xl`, used with `font-display`.
- UI type: `text-body-lg`, `text-body`, `text-body-sm`, `text-ui`, `text-label`.
- Layout: `px-gutter` (64px), `pt-section` (160px), `max-w-page` (1440px).

Tailwind's default palette is turned off, so off-brand colours fail to compile.
