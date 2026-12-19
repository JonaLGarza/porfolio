# Jonathan's Portfolio — React + TypeScript + Vite

[![CI](https://github.com/JonaLGarza/porfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/JonaLGarza/porfolio/actions/workflows/ci.yml)

A fully responsive, developer-focused portfolio built using scalable architecture, atomic design, and best-in-class tooling.  
This project showcases UI craftsmanship, robust code organization, and progressive enhancement using the modern React ecosystem.

---

## 🧠 Highlights

- ⚛️ **Built with React 19** and **TypeScript** using **Vite** for lightning-fast dev experience
- 🌙 **Dark mode** with `next-themes` and localStorage support
- 🧱 **Atomic Design System** (Atoms → Molecules → Organisms)
- 🧪 **Storybook with Chromatic CI** for visual regression testing
- 💥 **Custom Error Boundary** with animated fallback and GitHub issue linking
- 🎨 **Framer Motion** for elegant transitions and interactions
- 💅 **TailwindCSS** for fast, composable styling
- 🔁 **React Router v6+** with lazy-loaded routes & Suspense fallback
- ⚙️ Strict ESLint/Prettier rules using Airbnb base and CVA for variant support

---

## 🪙 Web3 Lab (`/porfolio/lab`)

Also available as its own repository and site: [JonaLGarza/phantom-lab](https://github.com/JonaLGarza/phantom-lab) · [jonalgarza.github.io/phantom-lab](https://jonalgarza.github.io/phantom-lab/).

Four small, real integrations with the **Phantom** wallet:

1. **Solana mainnet**: injected-provider lifecycle (`usePhantom`: eager trusted reconnect, connect/disconnect, account changes), SOL balance, recent signatures, message signing, and live network stats polled with React Query.
2. **Perp markets**: live [Hyperliquid](https://hyperliquid.xyz) perpetuals, the venue behind Phantom Perps. One `metaAndAssetCtxs` request polled every 5s and narrowed with `select`; 24h of 15-minute candles with `keepPreviousData` while switching markets; hand-rolled SVG chart with crosshair, tooltip and a screen-reader table.
3. **Multi-chain**: one `ChainAdapter` interface (`src/lib/chains`) and seven networks: Solana (`@solana/web3.js`), Bitcoin (Esplora API plus a hand-written BIP-173/BIP-350 bech32/bech32m validator for SegWit and Taproot) and Ethereum, Base, Polygon, BNB Chain and HyperEVM (`ethers.js`). Phantom's EVM provider handles accounts, `wallet_switchEthereumChain` and `personal_sign` with local `verifyMessage`; its Bitcoin provider exposes payment and ordinals accounts and BIP-322 signing. Adding a chain = adding an adapter.
4. **Devnet transfer**: builds a System Program transfer, signs it with `signTransaction`, submits and confirms it on **devnet** only (the devnet blockhash makes it invalid on mainnet). Form validation with zod + react-hook-form, staged progress UI, optimistic balance update with rollback.

Override endpoints with `VITE_SOLANA_RPC`, `VITE_SOLANA_DEVNET_RPC`, `VITE_ETHEREUM_RPC`, `VITE_BASE_RPC`, `VITE_POLYGON_RPC`, `VITE_BNB_RPC`, `VITE_HYPEREVM_RPC`, `VITE_BITCOIN_API`, `VITE_HYPERLIQUID_INFO`.

## 🔎 SEO and accessibility

- **Static prerendering:** `yarn build` renders every page in English and Spanish (`/porfolio/es/...`) with React 19 `prerenderToNodeStream` and the React Router static handler (`src/entry-server.tsx`, `scripts/prerender.mjs`). Each page ships its full content, title, description, canonical, `hreflang` alternates, Open Graph and `Person` JSON-LD, and the client hydrates it. `sitemap.xml` (with language alternates) and `robots.txt` come from the same route list (`src/seo/site.ts`) that `<Seo>` uses at runtime.
- axe-core: 0 WCAG 2.2 AA violations on every route; skip link, landmarks, one H1 per page, `lang` synced with the selected language, reduced-motion support.
- Full audit with before/after scores and limitations: [docs/AUDIT.md](docs/AUDIT.md).

## ⚡ Performance

The app chunk that changes on every deploy went from **179.6 KB to 38.4 KB gzip (−79%)**, now including the whole home page:

| Chunk (gzip) | Before | After |
| --- | --- | --- |
| App code (`index`, changes every deploy, includes home) | 179.6 KB | 38.4 KB |
| React + React Router (`react-vendor`, long-cached) | (in app chunk) | 85.6 KB |
| i18next (`i18n`, long-cached) | (in app chunk) | 17.5 KB |
| framer-motion | (in app chunk) | removed |

- **framer-motion removed**: it was the largest dependency (~100 KB gzip, bigger than React DOM) and only drove entrance animations.
- **Vendor chunks** (`manualChunks`): React and i18n rarely change, so returning visitors keep them cached across deploys.
- **Route- and section-level splitting**: `@solana/web3.js` loads only on `/lab`; `ethers` only with the multi-chain section.

## ✅ Testing

```bash
yarn test            # Vitest + Testing Library: 84 unit and component tests
yarn test:coverage   # enforces coverage on src/lib and src/hooks (lines ≥ 95%, branches/functions ≥ 85%)
yarn build && yarn test:e2e   # Playwright + axe: 67 end-to-end tests on desktop and mobile, against the prerendered build
npx @lhci/cli autorun          # Lighthouse CI (median of 3 runs): a11y/BP/SEO = 100, perf ≥ 0.85 on CI hardware, CLS, TBT and weight budgets
```

Covers the chain registry and address validation (including the official BIP-173/BIP-350 Bitcoin vectors), Hyperliquid market transforms and formatting, transfer schema and transaction building (decoded instruction data), the `usePhantom` / `useEvmWallet` / `useBitcoinWallet` hooks against fake Phantom providers, and the transfer form. CI runs lint, unit tests with coverage thresholds and the build, then end-to-end + axe and Lighthouse CI budgets in parallel, on every PR.

---

## 🚀 Tech Stack

| Tool                  | Purpose                                                          |
|-----------------------|------------------------------------------------------------------|
| **React 19**          | UI library for declarative, component-driven interfaces          |
| **TypeScript**        | Strong typing & IntelliSense                                    |
| **Vite**              | Fast bundler with HMR                                            |
| **Tailwind CSS**      | Utility-first styling                                            |
| **React Router DOM**  | Routing with layout & nested routes                             |
| **React Query**       | Server-state caching, polling and mutations                      |
| **@solana/web3.js**   | Solana RPC access, transaction building and devnet transfers      |
| **ethers.js**         | EVM chains (Ethereum, Base, Polygon, BNB Chain, HyperEVM)        |
| **Hyperliquid API**   | Live perp market data (prices, funding, open interest, candles)  |
| **Vitest + RTL**      | Unit and component tests                                         |
| **Zod**               | Form validation with TypeScript inference                        |
| **React Hook Form**   | Lightweight form library with great performance                  |
| **Framer Motion**     | Animations & transitions                                         |
| **Lucide-react**      | Icon library for modern interfaces                               |
| **Storybook**         | UI component explorer with design system docs                    |
| **Chromatic**         | CI for Storybook, visual testing, and UI snapshots               |
| **ESLint & Prettier** | Code linting and formatting enforcement                          |
| **clsx & cva**        | Condition-based styling + variant support                        |

---

## 📁 Folder Structure

```
src/
├── assets/             # Static assets like images, logos, icons
├── components/         
│   ├── atoms/          # UI primitives (e.g., Button, Input, Avatar)
│   ├── molecules/      # Grouped atoms (e.g., SkillPill, FallbackMessage)
│   └── organisms/      # Complex reusable UI blocks (e.g., ResumeHeader, ErrorBoundary)
├── hooks/              # Custom hooks (e.g., useMobileMenu, useThemeToggle)
├── layout/             # Application-level layouts (e.g., MainLayout)
├── lib/                # Utilities (e.g., cn, helpers)
├── pages/              # Route-level views (e.g., Home, Contact, Projects)
├── router/             # App routing setup using React Router
├── styles/             # Tailwind global styles, animations
├── types/              # Shared TypeScript types/interfaces
├── App.tsx             # Entry point with RouterProvider + Suspense
└── main.tsx            # Vite bootstrap with theme/provider wrapping
```

---

## 📘 Component Documentation

This project includes full Storybook support with Chromatic for:

- 🧩 **Visual regression testing**
- 🧪 **Autodocs & interaction testing**
- 🧱 **Atomic design structure**
- 🧼 **Lint-safe UI development workflow**

### Run Storybook:

```bash
yarn storybook
```

### Test Snapshots with Chromatic:

```bash
yarn chromatic
```

---

## 💥 Error Handling

Includes a custom `ErrorBoundary` component that:

- Catches client-side rendering errors
- Shows an animated fallback with options:
  - 🔁 Reload page
  - 🏠 Go to homepage
  - 🐛 Open GitHub issue

✅ Also tested with Storybook via `ErrorThrowingComponent`.

---

## 🔀 Lazy Routing & Suspense

Dynamic routing is enabled via `React.lazy()` and `Suspense`:

```tsx
const Home = lazy(() => import("../pages/Home"));
const Projects = lazy(() => import("../pages/Projects"));
```

Wrapped in a `LazyWrapper` component that shows a fallback while loading:

```tsx
<Suspense fallback={<div className="text-center py-10">Loading...</div>}>
  <Outlet />
</Suspense>
```

---

## 📦 Scripts

```bash
yarn dev             # Start dev server (Vite)
yarn build           # Production build
yarn preview         # Preview the built site locally
yarn storybook       # Run Storybook
yarn chromatic       # Push Storybook to Chromatic
yarn lint            # Run ESLint
```

---

## 🌍 Deployment (GitHub Pages)

Production builds are deployed to GitHub Pages via GitHub Actions.

> `vite.config.ts` uses `base: '/porfolio/'` for correct public paths.

```ts
export default defineConfig({
  base: '/porfolio/',
  plugins: [...],
});
```

✅ Deployed at: [https://jonalgarza.github.io/porfolio](https://jonalgarza.github.io/porfolio)

---

## 🧪 Future Plans

- [x] Vitest + React Testing Library
- [ ] Playwright for E2E tests
- [ ] 3D experience using Three.js
- [x] Internationalization (i18n, EN/ES)
- [x] Multi-chain support (ethers.js)
- [x] Bitcoin, BNB Chain and HyperEVM
- [x] Live perp markets
- [ ] SPL token balances
- [ ] PDF resume export with Puppeteer

---

## 🙋🏻‍♂️ About Me

**Jonathan Arturo López de la Garza**  
Senior Full-Stack Engineer (9+ years) — React | TypeScript | Node.js | React Query | Web3  
Former startup CTO · Solidity since 2017 · English C2 · Saltillo, MX (remote)

- 💼 [LinkedIn](https://www.linkedin.com/in/jonathanlgarza/)
- 🧠 [GitHub](https://github.com/JonaLGarza)
- 📘 [Storybook Live](https://67faeb0c6c52986ce6872a8d-ufsjvdyguk.chromatic.com/)
- 🧪 [Chromatic Library](https://www.chromatic.com/library?appId=67faeb0c6c52986ce6872a8d)

---

## 🤝 Contributions

This is a personal showcase, but you're welcome to open PRs, issues, or just leave a ⭐ if you like it!

## 📄 License

Released under the [MIT License](LICENSE).

---

🛠 Built with love, caffeine, and Tailwind magic.