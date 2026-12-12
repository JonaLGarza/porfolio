/**
 * Single source of truth for per-route SEO. Used at runtime by <Seo> and at
 * build time by the static-routes Vite plugin (vite.config.ts), so the HTML
 * a crawler receives and the tags React sets after navigation always match.
 */
export const SITE = {
  origin: "https://jonalgarza.github.io",
  base: "/porfolio/",
  name: "Jonathan López",
  fullName: "Jonathan Arturo López de la Garza",
  jobTitle: "Senior Frontend Engineer",
  email: "jonathanlgarza@outlook.com",
  locale: "en_US",
  ogImage: "og.png",
  sameAs: ["https://github.com/JonaLGarza", "https://www.linkedin.com/in/jonathanlgarza"],
} as const;

export interface RouteMeta {
  /** Path relative to the base, "" for home. */
  path: "" | "projects" | "lab" | "contact";
  title: string;
  description: string;
  /** Short summary rendered inside <noscript> for crawlers and no-JS readers. */
  summary: string;
}

export const ROUTES: RouteMeta[] = [
  {
    path: "",
    title: "Jonathan López — Senior Frontend Engineer (React, TypeScript, Web3)",
    description:
      "Senior frontend engineer with 9+ years in React and TypeScript. Former startup CTO, now building enterprise Next.js apps and a live Phantom wallet lab across 7 blockchains.",
    summary:
      "Jonathan Arturo López de la Garza is a senior frontend engineer based in Saltillo, Mexico, working remotely. 9+ years with React and TypeScript, former startup CTO, currently a senior full-stack developer at AMALGA Group / Codal for Waste Management.",
  },
  {
    path: "projects",
    title: "Projects — Jonathan López",
    description:
      "Selected work: a Phantom Web3 lab across 7 networks, a smart-contract real-estate platform, enterprise Next.js apps for Waste Management, design systems and a PWA revamp that lifted retention 53%.",
    summary: "Projects by Jonathan López: Web3, design systems, enterprise React and Next.js, performance work.",
  },
  {
    path: "lab",
    title: "Web3 Lab — Phantom wallet, perp markets and 7 chains | Jonathan López",
    description:
      "Live Phantom integrations built with React Query: Solana, Bitcoin and five EVM chains behind one adapter interface, Hyperliquid perp markets, and devnet SOL transfers with optimistic UI.",
    summary:
      "A working Web3 lab: Phantom wallet connections on Solana, Bitcoin, Ethereum, Base, Polygon, BNB Chain and HyperEVM, live Hyperliquid perpetual markets and devnet SOL transfers.",
  },
  {
    path: "contact",
    title: "Contact — Jonathan López, Senior Frontend Engineer",
    description:
      "Open to senior frontend and Web3 roles on remote teams. Email jonathanlgarza@outlook.com, or find Jonathan on LinkedIn and GitHub.",
    summary: "Contact Jonathan López by email at jonathanlgarza@outlook.com, on LinkedIn or on GitHub.",
  },
];

export const absoluteUrl = (path: string) => `${SITE.origin}${SITE.base}${path ? `${path}/` : ""}`;

export const personJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.fullName,
  alternateName: SITE.name,
  jobTitle: SITE.jobTitle,
  email: `mailto:${SITE.email}`,
  url: absoluteUrl(""),
  image: `${SITE.origin}${SITE.base}me-640.webp`,
  address: { "@type": "PostalAddress", addressLocality: "Saltillo", addressRegion: "Coahuila", addressCountry: "MX" },
  worksFor: { "@type": "Organization", name: "AMALGA Group / Codal" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Tecnológica de Coahuila" },
  knowsLanguage: ["es", "en"],
  knowsAbout: ["React", "TypeScript", "Next.js", "React Query", "Solana", "Web3", "Design systems"],
  sameAs: SITE.sameAs,
});
