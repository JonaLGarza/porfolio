import { useTranslation } from "react-i18next";

const LANGS = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
] as const;

/** Two-option segmented control; the active language is announced as pressed. */
export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en";
  return (
    <div role="group" aria-label={t("header.language")} className="inline-flex rounded-md border border-border p-0.5">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          aria-pressed={current === l.code}
          aria-label={l.name}
          onClick={() => i18n.changeLanguage(l.code)}
          className={`h-9 min-w-10 rounded-[5px] px-2 text-sm font-semibold ${
            current === l.code ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
