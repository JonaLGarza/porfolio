import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocale } from "../../../hooks/useLocale";

interface Work {
  title: string;
  description: string;
  badges: string[];
  link?: string;
  linkLabel?: string;
}

export default function SelectedWork() {
  const { t } = useTranslation();
  const { lp } = useLocale();
  const items = t("projects_section.items", { returnObjects: true }) as Work[];

  return (
    <section aria-labelledby="work-title" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="work-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold">
          {t("projects_section.heading")}
        </h2>
        <Link to={lp("/porfolio/projects")} className="font-medium text-primary underline-offset-4 hover:underline">
          {t("projects_section.all")}
        </Link>
      </div>
      <ol className="mt-8 border-t border-border">
        {Array.isArray(items) &&
          items.map((w) => (
            <li key={w.title} className="grid gap-3 border-b border-border py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-10">
              <h3 className="text-xl font-semibold leading-snug">
                {w.link ? (
                  <Link to={lp(w.link)} className="underline-offset-4 hover:underline">
                    {w.title}
                  </Link>
                ) : (
                  w.title
                )}
              </h3>
              <div>
                <p className="max-w-[65ch] text-muted-foreground">{w.description}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="sr-only">{t("projects_section.stack")}: </span>
                  {w.badges.join(", ")}
                </p>
                {w.link && w.linkLabel && (
                  <Link to={lp(w.link)} className="mt-3 inline-flex font-medium text-primary underline-offset-4 hover:underline">
                    {w.linkLabel}
                  </Link>
                )}
              </div>
            </li>
          ))}
      </ol>
    </section>
  );
}
