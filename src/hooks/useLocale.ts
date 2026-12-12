import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { langFromPath, localizePath, type Lang } from "../lib/locale";

export function useLocale() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const lp = useCallback((path: string) => localizePath(path, lang), [lang]);
  /** The current page in another language. */
  const switchTo = useCallback((target: Lang) => localizePath(pathname, target), [pathname]);
  return { lang, lp, switchTo };
}
