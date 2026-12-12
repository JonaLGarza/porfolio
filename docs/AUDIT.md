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

1. `/projects`, `/lab` and `/contact` returned **HTTP 404** (served from `404.html`), so search engines could not index them. A build plugin wrote `<route>/index.html` with route-specific metadata (replaced in phase 1 by full prerendering).
2. No robots.txt, sitemap, canonical, Open Graph or structured data; generic duplicate titles; favicon path pointed outside `/porfolio/` (404).
3. Two H1s on the home page and a site-name H1 on every page; first heading was "Resume Overview".
4. Icon-only theme button without a name, 38 decorative SVGs exposed as images, unnamed project links, no `<main>`, non-focusable scroll region, low-contrast green in the Lab.
5. `/lab` overflowed 42 px horizontally on mobile (screen-reader table not clipped).
6. Template signals: default shadcn theme, glowing avatar halo, pill cloud of ~40 skills, identical card grids, entrance animations on every section, clipped tech-stack row.

## Phase 1 follow-up (technical work)

| Category | After redesign | After phase 1 | What changed |
| --- | ---: | ---: | --- |
| Technical SEO | 82 | 96 | Full static prerender (React 19 `prerenderToNodeStream` + React Router static handler): every page ships its real content in HTML and hydrates. Spanish pages under `/es/` with `hreflang` (en, es, x-default) in HTML and in the sitemap |
| On-Page SEO | 85 | 92 | Localized titles and descriptions, `og:locale` alternates, language links crawlable as real `<a>` tags |
| Web Performance | 92 | 97 | Lab mobile 85 → 96: mainnet reads use plain JSON-RPC, `@solana/web3.js` loads only with the devnet panel, ethers only with the multi-chain section; Lab chunk 130 → 9.9 KB gzip |
| Accessibility | 92 | 96 | Focus trap and focus return in the mobile menu, keyboard-operable price chart with live announcements, label-in-name fix on language links (found by the new e2e suite) |
| Responsive Design | 88 | 90 | Horizontal-overflow checks on every page at desktop and Pixel 7 sizes, enforced in CI |
| Code Quality | 82 | 94 | Button wrapper removed; 84 unit tests with enforced coverage (lines 96.9%, branches 87.6%, functions 87.9%); 67 Playwright + axe e2e tests; Lighthouse CI budgets on every PR; bugs caught by tests: base58 leading zero, zod resolver, language-link name |
| Professionalism | 86 | 88 | Complete bilingual site with matching metadata |

UI Design (82), UX Design (80), Branding (70), Visual Hierarchy (84), Typography (80), Conversion (78) and Originality (68) are unchanged: the remaining gap there is content and brand input (case studies, photography, a custom domain), covered by phases 2 and 3.

**Lighthouse CI (mobile, performance / accessibility / best practices / SEO):** home 97/100/100/100, projects 98/100/100/100, lab 96/100/100/100, contact 98/100/100/100, `/es/` 98/100/100/100. LCP 2.0–2.2 s on simulated slow 4G, CLS ≤ 0.019.

## Limitations

- ~~No full prerender~~ and ~~Spanish shares the English URL~~: resolved in phase 1.
- **Search Console.** Verifying the property and submitting the sitemap needs the site owner's Google account.
- **Third-party uptime.** The Lab and the home panel call public RPCs and the Hyperliquid API. When they rate-limit, the browser logs network errors; the UI shows an "unavailable" state. Lighthouse CI skips only the `errors-in-console` audit for that reason, while the e2e suite (third parties blocked) fails on any console error from the app itself.
- **Live data is client-side.** Block heights, prices and wallet state are fetched in the browser after hydration by design; the prerendered HTML shows their loading state.
- **GitHub Pages limits.** Cache lifetime is fixed at 10 minutes and custom headers (CSP, long-lived immutable caching) cannot be set.
- **Both languages ship in the i18n chunk** (17.5 KB gzip). Splitting per language would save about 8 KB.
- **Not measured:** real-user metrics (no analytics), manual screen-reader passes (VoiceOver, NVDA), real-device testing, and conversion rates.
