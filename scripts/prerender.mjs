// Writes fully rendered HTML for every route and language, plus sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const dist = "dist";
const { render } = await import(pathToFileURL(join("dist-ssr", "entry-server.js")).href);
const { ROUTES, SITE, absoluteUrl } = await import(pathToFileURL(join("dist-ssr", "site.js")).href);

const template = readFileSync(join(dist, "index.html"), "utf8");
const font = readdirSync(join(dist, "assets")).find((f) => /^schibsted-grotesk-latin-wght-normal-.*\.woff2$/.test(f));
const fontPreload = font
  ? `<link rel="preload" href="${SITE.base}assets/${font}" as="font" type="font/woff2" crossorigin />`
  : "";

async function page(url, mode) {
  const { html, helmet } = await render(url);
  const head = [
    helmet.title.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.script.toString(),
    fontPreload,
  ]
    .join("\n    ")
    .replace(/hrefLang=/g, "hreflang=");
  return template
    .replace(/<html[^>]*>/, `<html ${helmet.htmlAttributes.toString()}>`)
    .replace(/<title>.*?<\/title>/s, head)
    .replace('<div id="root"></div>', `<div id="root" data-ssr="${mode}">${html}</div>`);
}

let count = 0;
for (const lang of ["en", "es"]) {
  for (const route of ROUTES) {
    const rel = [lang === "es" ? "es" : "", route.path].filter(Boolean).join("/");
    const dir = join(dist, rel);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), await page(absoluteUrl(route.path, lang), "page"));
    count++;
  }
}

// Unknown URLs: the SPA re-renders client-side (no hydration) so any path or language works.
writeFileSync(join(dist, "404.html"), await page(`${SITE.origin}${SITE.base}__not-found__/`, "fallback"));

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.flatMap((r) =>
  ["en", "es"].map(
    (lang) => `  <url>
    <loc>${absoluteUrl(r.path, lang)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${absoluteUrl(r.path, "en")}" />
    <xhtml:link rel="alternate" hreflang="es" href="${absoluteUrl(r.path, "es")}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(r.path, "en")}" />
  </url>`,
  ),
).join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.origin}${SITE.base}sitemap.xml\n`);

rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${count} pages + 404.html, sitemap.xml, robots.txt`);
