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
  jobTitle: "Senior Full-Stack Engineer",
  email: "jonathanlgarza@outlook.com",
  locale: "en_US",
  ogImage: "og.png",
  sameAs: ["https://github.com/JonaLGarza", "https://www.linkedin.com/in/jonathanlgarza"],
} as const;

/** Name and date as printed on the certificate; the URL is Sanity's public page for it. */
export const CERTIFICATION = {
  name: "Sanity certified content operator",
  issuer: "Sanity",
  issued: "2025-10-21",
  url: "https://www.sanity.io/learn/certification/sanity-certified-content-operator/share/gJqFzSigB",
} as const;

import type { Lang } from "../lib/locale";

interface Copy {
  title: string;
  description: string;
}

export interface RouteMeta extends Copy {
  /** Path relative to the base, "" for home. */
  path: "" | "projects" | "lab" | "contact";
  /** Short plain-text summary of the page. */
  summary: string;
  es: Copy;
}

export const ROUTES: RouteMeta[] = [
  {
    path: "",
    title: "Jonathan López — Senior Full-Stack Engineer (React, TypeScript, Node.js, Web3)",
    description:
      "Senior full-stack engineer with 9+ years in React, TypeScript, Node.js and Python. Former startup CTO, now building enterprise Next.js apps and a live Phantom wallet lab across 7 blockchains.",
    summary:
      "Jonathan Arturo López de la Garza is a senior full-stack engineer based in Saltillo, Mexico, working remotely. 9+ years with React, TypeScript, Node.js and Python, former startup CTO, currently a senior full-stack developer at AMALGA Group / Codal, building the customer platform of a Fortune 500 company.",
    es: {
      title: "Jonathan López — Ingeniero Full-Stack Senior (React, TypeScript, Node.js, Web3)",
      description:
        "Ingeniero full-stack senior con más de 9 años en React, TypeScript, Node.js y Python. Ex-CTO de startup; hoy desarrolla apps empresariales en Next.js y un laboratorio en vivo con la wallet Phantom en 7 blockchains.",
    },
  },
  {
    path: "projects",
    title: "Projects — Jonathan López",
    description:
      "Selected work: a Phantom Web3 lab across 7 networks, a smart-contract real-estate platform, a Fortune 500 customer platform in Next.js, design systems and a PWA revamp that lifted retention 53%.",
    summary: "Projects by Jonathan López: Web3, design systems, enterprise React and Next.js, performance work.",
    es: {
      title: "Proyectos — Jonathan López",
      description:
        "Trabajo destacado: un laboratorio Web3 con Phantom en 7 redes, una plataforma inmobiliaria con smart contracts, la plataforma de clientes de una empresa Fortune 500 en Next.js, sistemas de diseño y una PWA que aumentó la retención un 53%.",
    },
  },
  {
    path: "lab",
    title: "Web3 Lab — Phantom wallet, perp markets and 7 chains | Jonathan López",
    description:
      "Live Phantom integrations built with React Query: Solana, Bitcoin and five EVM chains behind one adapter interface, Hyperliquid perp markets, and devnet SOL transfers with optimistic UI.",
    summary:
      "A working Web3 lab: Phantom wallet connections on Solana, Bitcoin, Ethereum, Base, Polygon, BNB Chain and HyperEVM, live Hyperliquid perpetual markets and devnet SOL transfers.",
    es: {
      title: "Laboratorio Web3 — wallet Phantom, mercados de perpetuos y 7 cadenas | Jonathan López",
      description:
        "Integraciones en vivo con Phantom hechas con React Query: Solana, Bitcoin y cinco cadenas EVM detrás de una interfaz de adaptadores, mercados de perpetuos de Hyperliquid y transferencias de SOL en devnet con UI optimista.",
    },
  },
  {
    path: "contact",
    title: "Contact — Jonathan López, Senior Full-Stack Engineer",
    description:
      "Open to senior full-stack, frontend and Web3 roles on remote teams. Email jonathanlgarza@outlook.com, or find Jonathan on LinkedIn and GitHub.",
    summary: "Contact Jonathan López by email at jonathanlgarza@outlook.com, on LinkedIn or on GitHub.",
    es: {
      title: "Contacto — Jonathan López, Ingeniero Full-Stack Senior",
      description:
        "Disponible para roles senior full-stack, de frontend y Web3 en equipos remotos. Escribe a jonathanlgarza@outlook.com o encuentra a Jonathan en LinkedIn y GitHub.",
    },
  },
];

export const absoluteUrl = (path: string, lang: Lang = "en") =>
  `${SITE.origin}${SITE.base}${lang === "es" ? "es/" : ""}${path ? `${path}/` : ""}`;

export const metaFor = (path: RouteMeta["path"], lang: Lang): Copy => {
  const route = ROUTES.find((r) => r.path === path)!;
  return lang === "es" ? route.es : { title: route.title, description: route.description };
};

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
  description: "Senior full-stack engineer specialized in React, TypeScript, Node.js and Web3.",
  knowsAbout: ["React", "TypeScript", "Next.js", "Sanity CMS", "React Query", "Node.js", "NestJS", "Python", "FastAPI", "Solana", "Web3", "Design systems"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: CERTIFICATION.name,
    credentialCategory: "certification",
    url: CERTIFICATION.url,
    dateCreated: CERTIFICATION.issued,
    recognizedBy: { "@type": "Organization", name: CERTIFICATION.issuer, url: "https://www.sanity.io" },
  },
  sameAs: SITE.sameAs,
});
