import { Helmet } from "react-helmet-async";
import { useLocale } from "../hooks/useLocale";
import { SITE, absoluteUrl, metaFor, personJsonLd, type RouteMeta } from "./site";

/**
 * Head tags for a page: title, description, canonical, hreflang alternates,
 * social cards and Person JSON-LD. The build-time prerenderer serializes these
 * into each route's HTML, and React Helmet keeps them in sync on navigation.
 */
export default function Seo({ path, noindex, title }: { path: RouteMeta["path"]; noindex?: boolean; title?: string }) {
  const { lang } = useLocale();
  const meta = { ...metaFor(path, lang), ...(title ? { title } : {}) };
  const url = absoluteUrl(path, lang);
  const image = `${SITE.origin}${SITE.base}${SITE.ogImage}`;
  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      {!noindex && <link rel="alternate" hrefLang="en" href={absoluteUrl(path, "en")} />}
      {!noindex && <link rel="alternate" hrefLang="es" href={absoluteUrl(path, "es")} />}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={absoluteUrl(path, "en")} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content={lang === "es" ? "es_MX" : "en_US"} />
      <meta property="og:locale:alternate" content={lang === "es" ? "en_US" : "es_MX"} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE.name}, ${SITE.jobTitle}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">{JSON.stringify(personJsonLd())}</script>
    </Helmet>
  );
}
