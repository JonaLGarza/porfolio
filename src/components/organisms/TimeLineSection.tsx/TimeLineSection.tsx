import { Briefcase, Crown, GraduationCap } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ExperienceItem {
  year: string;
  title: string;
  company: string;
  type: "work" | "lead" | "edu";
  bullets: string[];
}

const iconFor = {
  work: <Briefcase className="size-3 text-primary-foreground" />,
  lead: <Crown className="size-3 text-primary-foreground" />,
  edu: <GraduationCap className="size-3 text-primary-foreground" />,
};

export default function TimelineSection() {
  const { t } = useTranslation();
  const items = t("experience", { returnObjects: true }) as ExperienceItem[];

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-8">{t("timeline_heading")}</h2>
      <ol className="relative border-l border-muted-foreground/30 space-y-10">
        {Array.isArray(items) &&
          items.map((item) => (
            <li key={`${item.company}-${item.year}`} className="ml-4 relative">
              <div className="absolute -left-[26px] top-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                {iconFor[item.type] ?? iconFor.work}
              </div>
              <div className="pl-4">
                <div className="text-sm text-muted-foreground mb-1">{item.year}</div>
                <div className="font-semibold text-base">{item.title}</div>
                <div className="text-sm text-muted-foreground mb-2">{item.company}</div>
                {item.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground leading-relaxed">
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
