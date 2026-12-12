import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { ROUTES, SITE, absoluteUrl, type RouteMeta } from "./site";

/** Keeps title, description, canonical and social tags in sync on client-side navigation. */
export default function Seo({ path, noindex }: { path: RouteMeta["path"]; noindex?: boolean }) {
  const { i18n } = useTranslation();
  const meta = ROUTES.find((r) => r.path === path)!;
  const url = absoluteUrl(path);
  const image = `${SITE.origin}${SITE.base}${SITE.ogImage}`;
  return (
    <Helmet htmlAttributes={{ lang: i18n.resolvedLanguage ?? "en" }}>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
