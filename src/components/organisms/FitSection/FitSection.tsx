import { Boxes, MessagesSquare, Rocket, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

interface FitItem {
  title: string;
  body: string;
}

const icons = [Boxes, Rocket, MessagesSquare, Users];

export default function FitSection() {
  const { t } = useTranslation();
  const items = t("fit.items", { returnObjects: true }) as FitItem[];

  return (
    <section aria-labelledby="fit-title" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <h2 id="fit-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold">
        {t("fit.heading")}
      </h2>
      <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {Array.isArray(items) &&
          items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={item.title}>
                <Icon className="size-6 text-primary" aria-hidden />
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-[52ch] text-muted-foreground">{item.body}</p>
              </div>
            );
          })}
      </div>
    </section>
  );
}
