# Design, UX, SEO and performance audit (December 2026)

Independent audit of the redesigned portfolio, followed by fixes and a second measurement.

**Tools:** Lighthouse 12 (mobile and desktop presets), axe-core 4 (WCAG 2.2 AA + best practices), Playwright screenshots at 1440 px and 390 px in light and dark themes, and DOM inspection. Performance before/after was measured on the same machine with a local server that mimics GitHub Pages (gzip, `404.html` served with HTTP 404, directory redirects), so both builds are compared under identical conditions.

## Scores

| Category | Before | After | Main evidence after the fixes |
| --- | ---: | ---: | --- |
| UI Design | 55 | 82 | Own palette (cobalt on cool paper / deep navy), Schibsted Grotesk, consistent 6xl container and rhythm; no stock card grid |
| UX Design | 48 | 80 | Email CTA above the fold, clickable work items, real contact page with copy-to-clipboard, accessible mobile menu dialog |
| Branding | 28 | 70 | JL monogram, favicon set, Open Graph image, consistent voice; removed "Built with React + Vite" tagline |
| Visual Hierarchy | 48 | 84 | One H1 per page stating the value proposition; proof (metrics + live chains) right below |
| Typography | 42 | 80 | Self-hosted variable font, clamp-based scale, line length ≤ 75ch, balanced headings |
| Responsive Design | 60 | 88 | No horizontal overflow at 390 px on any route; tap targets ≥ 24 px (footer links 33 px) |
| Accessibility | 66 | 92 | axe: 0 violations on all routes; Lighthouse 100 on all routes; skip link, `<main>`, synced `lang`, reduced motion |
| Technical SEO | 20 | 82 | Every route returns HTTP 200 with its own HTML; sitemap.xml, robots.txt, canonical, noindex 404 |
| On-Page SEO | 38 | 85 | Unique title and description per route, Open Graph/Twitter cards, `Person` JSON-LD |
| Conversion Optimization | 32 | 78 | Availability statement, primary "Email me" CTA, prefilled subject, resume one click away everywhere |
| Web Performance | 88 | 92 | Lighthouse 96–100 on home, projects, contact; app chunk 47.2 → 38.4 KB gzip with the home page included |
| Code Quality | 70 | 82 | framer-motion and react-icons removed, 12 dead components deleted, lint clean, single SEO source of truth, 48 tests |
| Originality | 30 | 68 | Live block heights from 7 chains as the hero proof point |
| Professionalism | 52 | 86 | Consistent, error-free, credible end to end |

## Lighthouse (performance / accessibility / best practices / SEO)

| Route | Before (mobile) | After (mobile) | After (desktop) |
| --- | --- | --- | --- |
| Home | 94 / 93 / 100 / 100 | 96 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Projects | HTTP 404, not auditable | 97 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Web3 Lab | HTTP 404, not auditable | 85 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Contact | HTTP 404, not auditable | 97 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

CLS is 0–0.036 on every route (a first pass of the redesign regressed to 0.67 because the footer was visible while lazy routes loaded; fixed by reserving the viewport).

## Key findings that were fixed

1. `/projects`, `/lab` and `/contact` returned **HTTP 404** (served from `404.html`), so search engines could not index them. A build plugin (`build/staticRoutes.ts`) now writes `<route>/index.html` with route-specific metadata.
2. No robots.txt, sitemap, canonical, Open Graph or structured data; generic duplicate titles; favicon path pointed outside `/porfolio/` (404).
3. Two H1s on the home page and a site-name H1 on every page; first heading was "Resume Overview".
4. Icon-only theme button without a name, 38 decorative SVGs exposed as images, unnamed project links, no `<main>`, non-focusable scroll region, low-contrast green in the Lab.
5. `/lab` overflowed 42 px horizontally on mobile (screen-reader table not clipped).
6. Template signals: default shadcn theme, glowing avatar halo, pill cloud of ~40 skills, identical card grids, entrance animations on every section, clipped tech-stack row.

## Limitations

- **No full prerender.** Route HTML carries the right status, metadata, JSON-LD and a `<noscript>` summary, but the visible content is still rendered by JavaScript. Google renders JS; crawlers that do not will see the summary only. Full SSR/SSG would need a framework change (for example, Vite SSR or Next.js static export).
- **Spanish shares the English URL.** Language is a client-side preference, so there is no `hreflang` and metadata stays in English. Separate `/es/` routes would be needed for Spanish search results.
- **GitHub Pages limits.** Cache lifetime is fixed at 10 minutes and custom headers (CSP, long-lived immutable caching) cannot be set.
- **Web3 Lab on mobile (85).** The Lab ships @solana/web3.js and ethers; the heading now paints before they load, but the route stays heavier than the rest by design.
- **Not measured:** real-user metrics (no analytics), manual screen-reader passes, and conversion rates.
