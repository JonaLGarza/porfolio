/** Language lives in the URL: /porfolio/... is English, /porfolio/es/... is Spanish. */
export type Lang = "en" | "es";
export const LANGS: Lang[] = ["en", "es"];

const ES_PREFIX = /^\/porfolio\/es(?=\/|$)/;

export const langFromPath = (pathname: string): Lang => (ES_PREFIX.test(pathname) ? "es" : "en");

/** Maps an internal path ("/porfolio/lab") to the given language. Idempotent. */
export function localizePath(path: string, lang: Lang): string {
  const bare = path.replace(ES_PREFIX, "/porfolio");
  return lang === "es" ? bare.replace(/^\/porfolio/, "/porfolio/es") : bare;
}
