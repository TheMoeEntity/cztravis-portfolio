# CZ.Travis portfolio

Portfolio for CZ.Travis: graphic and motion design, and films in the making.
Built with Next.js (App Router), TypeScript and Tailwind CSS v4. Content comes
from Sanity, edited in the Studio embedded at `/studio`. The design source is the
Figma file "cz.travis Portfolio".

## Getting started

Requires Node 22+ and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env.local   # then fill in NEXT_PUBLIC_SANITY_PROJECT_ID
pnpm sanity login            # once per machine; the seed and typegen use it
pnpm seed                    # optional: the copy from the Figma design
pnpm dev                     # site at :3000, Studio at :3000/studio
```

The Studio only loads from origins added to the project's CORS list
(`pnpm sanity cors add http://localhost:3000 --credentials`).

## Content freshness

Pages are cached for up to a year and expired when content is published,
through two channels:

| Channel                   | Triggered by                         | Expires                             | Gap it covers                          |
| ------------------------- | ------------------------------------ | ----------------------------------- | -------------------------------------- |
| `<SanityLive />`          | A visitor's open tab                 | Only the queries the change touched | Instant updates for people watching    |
| Webhook `/api/revalidate` | Sanity, server to server, on publish | Every Sanity read (`cms:content`)   | Publishing while nobody is on the site |

Without the webhook, an edit published while nobody has the site open stays
invisible. Set it up once per environment:

1. Generate a secret: `openssl rand -hex 32`. Add it as
   `SANITY_REVALIDATE_SECRET` in the host's environment variables (and in
   `.env.local` to test locally).
2. At sanity.io/manage → the project → API → Webhooks, create a webhook:
   - URL: `https://<site>/api/revalidate`, dataset `production`
   - Trigger on: Create, Update, Delete
   - Filter: `_type != "inquiry"`. Contact-form submissions are documents
     too, and without the filter each one would expire every cached page.
   - Projection: `{_id, _type}`
   - Drafts and versions: off (only published content changes the site)
   - HTTP method POST, the newest API version offered, Secret: the value from step 1
3. Publish any change and check the webhook's attempt log in the same screen
   shows 200. A 401 means the secrets differ; a 500 means the site has no
   secret set.

## Draft preview

The Studio's **Preview** tab (Presentation tool) shows unpublished changes on
the real site as you type. Clicking a page opens its document; opening a
document lists the pages that use it. Visitors never see drafts: preview is
turned on per browser by a cookie that only the Studio can get.

Set it up once per environment:

1. At sanity.io/manage → the project → API → Tokens, add a token with
   **Viewer** permissions (never Editor: it reaches the browser during preview).
2. Add it as `SANITY_API_READ_TOKEN` in the host's environment variables (and
   in `.env.local`), then redeploy or restart.
3. In the Studio, open **Preview**. Edit a field and the page updates without
   publishing.

Without the token, preview is off: `/api/draft-mode/enable` answers 503 and the
public site is unaffected. Outside the Studio, a "Draft preview" bar shows
while preview is on, with an **Exit preview** button.

## Scripts

| Command            | What it does                                                         |
| ------------------ | -------------------------------------------------------------------- |
| `pnpm dev`         | Start the dev server                                                 |
| `pnpm build`       | Production build (fails if environment variables are invalid)        |
| `pnpm lint`        | ESLint, including the architecture boundary rules                    |
| `pnpm typecheck`   | Generate route types, then type-check                                |
| `pnpm format`      | Format with Prettier (Tailwind classes are sorted)                   |
| `pnpm test`        | Unit tests (Vitest)                                                  |
| `pnpm check`       | Lint, typecheck, format check and tests. Run it before every push    |
| `pnpm e2e`         | Browser tests and axe on every route. Run `pnpm build` first         |
| `pnpm e2e:install` | Download the Chromium and WebKit builds Playwright drives (once)     |
| `pnpm typegen`     | Regenerate `src/types/sanity.generated.ts` from schemas and queries  |
| `pnpm seed`        | Create the Figma copy in Sanity. Never overwrites existing documents |

## End-to-end tests

`e2e/` holds Playwright tests that run against a production build, in desktop
Chrome and in an iPhone profile on WebKit (Safari's engine):

- **Sequences:** nav → Work → filter → project → next project → back; play →
  seek → chapter on an episode; the contact form's error and sent states.
- **Accessibility:** axe (WCAG 2.2 AA rules) on every route, every detail
  template, and the open mobile menu.

Two rules keep them safe and stable:

- **They never send a real inquiry.** The form test fills the hidden honeypot,
  so the server answers "sent" before touching Sanity or Resend.
- **YouTube is faked** (`e2e/fixtures/fake-youtube-api.js`). The test checks
  our controls and chapters, not YouTube's embed, which needs the network and
  can show consent screens. Check the real embed by hand before launch.

Detail pages are found by following links, not hard-coded slugs, so the tests
keep passing when the sample content is replaced.

## Launch checklist

Things only the site owner can do (accounts, DNS, secrets), in order:

1. **Vercel project:** import the repo, then add every variable from
   `.env.example` under Settings → Environment Variables (Production, and
   Preview where it says so). `NEXT_PUBLIC_SITE_URL` is the final domain.
2. **Domain:** Settings → Domains → add it, then set the DNS records Vercel
   shows at the registrar. Vercel issues the HTTPS certificate itself.
3. **Analytics:** Analytics tab → Enable. It only loads on the production
   deployment (`isAnalyticsEnabled`), so previews and local builds aren't counted.
4. **Sanity CORS:** `pnpm sanity cors add https://<domain> --credentials`
   (the Studio at `/studio` and live updates only load from listed origins).
5. **Revalidation webhook:** create it once the domain is live (see "Content
   freshness"); `sanity hook list` should then show it.
6. **Draft preview:** create a Viewer token named `SANITY_API_READ_TOKEN`
   (see "Draft preview").
7. **Email:** verify the sending domain in Resend, then set
   `CONTACT_FROM_EMAIL` to an address on it. Send one real inquiry and check
   it arrives and shows as emailed in the Studio.
8. **Content:** replace the sample documents and the placeholder social links.
9. **Real devices:** an iPhone in Safari (menu, scroll-to-top, video,
   form) and one Android phone. The WebKit tests can't cover touch scrolling
   or Safari's toolbar.
10. **Search and sharing (Studio → Site settings → Search and sharing):**
    fill in your full name, what you do, and a few keywords. Your name is
    what Google ties the site to ("CZ.Travis" stays as the alternate name).
    Add every profile link under socials: those links are how search engines
    confirm the profiles are the same person.
11. **Search Console:** add the domain at search.google.com/search-console
    (DNS verification), then submit `https://<domain>/sitemap.xml`. Do the
    same in Bing Webmaster Tools (it can import from Search Console); Bing
    also feeds ChatGPT search and Copilot.
12. **Check the result:** paste a project URL into
    search.google.com/test/rich-results (structured data) and into a WhatsApp
    or Slack message (share card). `curl -I https://<domain>/notes/nope`
    should say `404`.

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
  sanity/       The Studio: schemas, sidebar structure, config. Only /studio imports it.
```

Rules, enforced by ESLint (`eslint-plugin-boundaries`), so breaking one fails `pnpm lint`:

- Dependencies flow one way: `app → features → components · hooks · lib → constants · types`.
- **Features never import from each other.** When a page needs several features, its `page.tsx` combines them.
- `types/` may use `import type` from other layers, but never runtime code.
- Every file in `src/` must belong to one of the folders above.
- Site code reads content through `lib/sanity` (client, queries, `cachedSanity`), never
  `src/sanity`, so the Studio's bundle stays out of public pages.

Content types:

- After changing a schema or a GROQ query, run `pnpm typegen` and commit the result.
  To confirm nothing is stale: `pnpm typegen && git diff --exit-code src/types/sanity.generated.ts`.
- Wrap every query in `defineQuery` so TypeGen finds it and types its result.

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

- Colours: `bg`, `surface`, `line`, `line-dark`, `tan` (with `tan-2`, `tan-3` for
  placeholders), `ink`, `ink-muted`, `muted-01`.
- Display type: `text-display-28` up to `text-display-180`, named by the size in the 1440px
  Figma frame and used with `font-display`. Sizes are fluid below 1440px.
- UI type: `text-body-lg`, `text-body`, `text-body-sm`, `text-ui`, `text-label`.
- Layout: `px-gutter` (64px at 1440, 20px at 375), `pt-section` (160px, 96px on phones),
  `max-w-page` (1440px).

Tailwind's default palette is turned off, so off-brand colours fail to compile.
