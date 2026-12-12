import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocale } from "../../../hooks/useLocale";

const LANGS = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
] as const;

/** Links to the same page in each language, so crawlers can follow them too. */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { lang, switchTo } = useLocale();
  return (
    <nav aria-label={t("header.language")} className="inline-flex rounded-md border border-border p-0.5">
      {LANGS.map((l) => (
        <Link
          key={l.code}
          to={switchTo(l.code)}
          hrefLang={l.code}
          lang={l.code}
          aria-current={lang === l.code ? "true" : undefined}
          className={`inline-flex h-9 min-w-10 items-center justify-center rounded-[5px] px-2 text-sm font-semibold ${
            lang === l.code ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
          {/* The accessible name keeps the visible "EN"/"ES" (WCAG 2.5.3) and adds the full name. */}
          <span className="sr-only"> {l.name}</span>
        </Link>
      ))}
    </nav>
  );
}
