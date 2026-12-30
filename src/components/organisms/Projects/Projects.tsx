import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import ProjectFilter from "../../molecules/Filter/Filter";
import { Button } from "../../ui/button";
import { useLocale } from "../../../hooks/useLocale";

interface IProjects {
  title: string;
  description: string;
  link?: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  resources?: { label: string; href: string }[];
}

const SITE_PREFIX = "https://jonalgarza.github.io";

function ProjectTitle({ title, link }: { title: string; link?: string }) {
  const { t } = useTranslation();
  const { lp } = useLocale();
  if (!link) return <>{title}</>;
  if (link.startsWith(SITE_PREFIX + "/porfolio/") && !link.includes("#")) {
    return (
      <Link to={lp(link.replace(SITE_PREFIX, "").replace(/\/$/, ""))} className="underline-offset-4 hover:underline">
        {title}
      </Link>
    );
  }
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 underline-offset-4 hover:underline">
      {title}
      <ArrowUpRight className="mt-1 size-4 shrink-0" aria-hidden />
      <span className="sr-only"> ({t("projects.new_tab")})</span>
    </a>
  );
}

export default function ProjectsSection() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const projects = t("projects.items", { returnObjects: true }) as IProjects[];

  const filtered = Array.isArray(projects)
    ? projects.filter((p) => `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-12 pb-8 sm:px-8 md:pt-20">
      <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        {t("projects.heading")}
      </h1>
      <p className="mt-4 max-w-[60ch] text-lg text-muted-foreground">{t("projects.intro")}</p>

      <div className="mt-8 max-w-md">
        <ProjectFilter query={query} onQueryChange={setQuery} placeholder={t("projects.search_placeholder")} />
      </div>
      <p className="sr-only" aria-live="polite">{t("projects.results", { count: filtered.length })}</p>

      {filtered.length === 0 ? (
        <p className="mt-10 text-muted-foreground">{t("projects.empty", { query })}</p>
      ) : (
        <ul className="mt-8 grid border-t border-border md:grid-cols-2 md:gap-x-12">
          {filtered.map((p) => (
            <li key={p.title} className={`border-b border-border py-7 ${p.image ? "grid gap-6 md:col-span-2 md:grid-cols-2 md:items-center md:gap-12" : ""}`}>
              {p.image && (
                <img src={p.image} alt={p.imageAlt ?? ""} width={960} height={720} decoding="async" className="aspect-[16/10] w-full rounded-xl object-cover" />
              )}
              <div>
              <h2 className="text-xl font-semibold leading-snug">
                <ProjectTitle title={p.title} link={p.link} />
              </h2>
              <p className="mt-2 max-w-[60ch] text-muted-foreground">{p.description}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                <span className="sr-only">{t("projects_section.stack")}: </span>
                {p.tags.join(", ")}
              </p>
              {p.resources && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {p.resources.map(({ label, href }) => (
                    <Button key={href} asChild variant={href === p.link ? "default" : "outline"}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label}
                        <ArrowUpRight aria-hidden />
                        <span className="sr-only"> ({t("projects.new_tab")})</span>
                      </a>
                    </Button>
                  ))}
                </div>
              )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
