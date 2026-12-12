import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { ROUTES, SITE, absoluteUrl, personJsonLd, type RouteMeta } from "../src/seo/site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function headFor(meta: RouteMeta, opts: { noindex?: boolean; fontHref?: string } = {}) {
  const url = absoluteUrl(meta.path);
  const image = `${SITE.origin}${SITE.base}${SITE.ogImage}`;
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    opts.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${SITE.name}, ${SITE.jobTitle}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    opts.fontHref ? `<link rel="preload" href="${opts.fontHref}" as="font" type="font/woff2" crossorigin />` : "",
    `<script type="application/ld+json">${JSON.stringify(personJsonLd())}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

function noscriptFor(meta: RouteMeta) {
  const links = ROUTES.map((r) => `<a href="${SITE.base}${r.path ? `${r.path}/` : ""}">${esc(r.title.split(" — ")[0].split(" |")[0])}</a>`).join(" ");
  return `<noscript><main style="max-width:40rem;margin:3rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6"><h1>${esc(meta.title)}</h1><p>${esc(meta.summary)}</p><p><a href="mailto:${SITE.email}">${SITE.email}</a></p><nav>${links}</nav></main></noscript>`;
}

/**
 * GitHub Pages has no SPA rewrites, so /porfolio/lab used to be served by 404.html
 * with HTTP 404 (invisible to search engines). This writes a real
 * <route>/index.html per route with its own metadata, plus sitemap.xml and robots.txt.
 */
export function staticRoutes(): Plugin {
  let outDir = "dist";
  return {
    name: "static-routes",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const template = readFileSync(join(outDir, "index.html"), "utf8");
      const font = readdirSync(join(outDir, "assets")).find((f) =>
        /^schibsted-grotesk-latin-wght-normal-.*\.woff2$/.test(f),
      );
      const fontHref = font ? `${SITE.base}assets/${font}` : undefined;

      const render = (meta: RouteMeta, noindex = false) =>
        template
          .replace(/<title>.*?<\/title>/s, headFor(meta, { noindex, fontHref }))
          .replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptFor(meta)}`);

      for (const meta of ROUTES) {
        const dir = meta.path ? join(outDir, meta.path) : outDir;
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), render(meta));
      }

      // Unknown paths still boot the SPA (which renders its own not-found page), marked noindex.
      const notFound: RouteMeta = {
        path: "",
        title: `Page not found — ${SITE.name}`,
        description: ROUTES[0].description,
        summary: "This page does not exist. Go to the home page.",
      };
      writeFileSync(join(outDir, "404.html"), render(notFound, true));

      const today = new Date().toISOString().slice(0, 10);
      const urls = ROUTES.map(
        (r) => `  <url><loc>${absoluteUrl(r.path)}</loc><lastmod>${today}</lastmod></url>`,
      ).join("\n");
      writeFileSync(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(
        join(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}${SITE.base}sitemap.xml\n`,
      );
    },
  };
}
