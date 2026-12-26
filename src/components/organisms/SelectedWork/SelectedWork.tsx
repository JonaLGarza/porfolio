import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocale } from "../../../hooks/useLocale";

interface Work {
  title: string;
  description: string;
  badges: string[];
  link?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
}

const LINK = "underline-offset-4 hover:underline";

/** Site pages use the router; other sites open in a new tab, as on the projects page. */
function WorkLink({ to, className, children }: { to: string; className: string; children: ReactNode }) {
  const { t } = useTranslation();
  const { lp } = useLocale();
  if (to.startsWith("/")) return <Link to={lp(to)} className={className}>{children}</Link>;
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({t("projects.new_tab")})</span>
    </a>
  );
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
                  <WorkLink to={w.link} className={LINK}>{w.title}</WorkLink>
                ) : (
                  w.title
                )}
              </h3>
              <div>
                {w.image && (
                  <img src={w.image} alt={w.imageAlt ?? ""} width={960} height={720} loading="lazy" decoding="async" className="mb-5 aspect-[16/10] w-full rounded-xl object-cover" />
                )}
                <p className="max-w-[65ch] text-muted-foreground">{w.description}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  <span className="sr-only">{t("projects_section.stack")}: </span>
                  {w.badges.join(", ")}
                </p>
                {w.link && w.linkLabel && (
                  <WorkLink to={w.link} className={`mt-3 inline-block font-medium text-primary ${LINK}`}>{w.linkLabel}</WorkLink>
                )}
              </div>
            </li>
          ))}
      </ol>
    </section>
  );
}
