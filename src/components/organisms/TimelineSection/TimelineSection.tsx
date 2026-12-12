import { useTranslation } from "react-i18next";

interface ExperienceItem {
  year: string;
  title: string;
  company: string;
  type: "work" | "lead" | "edu";
  bullets: string[];
}

export default function TimelineSection() {
  const { t } = useTranslation();
  const items = t("experience", { returnObjects: true }) as ExperienceItem[];

  return (
    <section aria-labelledby="exp-title" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <h2 id="exp-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold">
        {t("timeline_heading")}
      </h2>
      <ol className="mt-8 border-t border-border">
        {Array.isArray(items) &&
          items.map((item) => (
            <li
              key={`${item.company}-${item.year}`}
              className="grid gap-2 border-b border-border py-7 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10"
            >
              <p className="text-sm font-medium text-muted-foreground tabular-nums md:pt-1">{item.year}</p>
              <div>
                <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="text-muted-foreground">{item.company}</p>
                {item.bullets.length > 0 && (
                  <ul className="mt-3 max-w-[70ch] list-disc space-y-1.5 pl-5 marker:text-border">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
      </ol>
    </section>
  );
}
