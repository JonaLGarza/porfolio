import { motion } from "framer-motion";
import { Boxes, Rocket, MessagesSquare, Users } from "lucide-react";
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
    <section className="py-10 px-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">{t("fit.heading")}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.isArray(items) &&
          items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                className="border border-muted rounded-lg p-5 bg-background shadow-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="size-4 text-primary" />
                  <h3 className="font-semibold">{item.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.body}</p>
              </motion.div>
            );
          })}
      </div>
    </section>
  );
}
