import { useTranslation } from "react-i18next";

interface SkillGroup {
  name: string;
  items: string[];
}

export default function SkillsSection() {
  const { t } = useTranslation();
  const groups = t("skills.groups", { returnObjects: true }) as SkillGroup[];

  return (
    <section aria-labelledby="skills-title" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <h2 id="skills-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold">
        {t("skills.heading")}
      </h2>
      <dl className="mt-8 border-t border-border">
        {Array.isArray(groups) &&
          groups.map((g) => (
            <div key={g.name} className="grid gap-1 border-b border-border py-5 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10">
              <dt className="font-semibold">{g.name}</dt>
              <dd className="max-w-[75ch] text-muted-foreground">{g.items.join(", ")}</dd>
            </div>
          ))}
      </dl>
    </section>
  );
}
