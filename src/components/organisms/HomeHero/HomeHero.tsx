import { Link } from "react-router-dom";
import { BadgeCheck, Download, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocale } from "../../../hooks/useLocale";
import { CERTIFICATION, SITE } from "../../../seo/site";
import LiveChains from "./LiveChains";

export default function HomeHero() {
  const { t } = useTranslation();
  const { lp } = useLocale();
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 pt-12 pb-16 sm:px-8 md:pt-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
      <div>
        <div className="flex items-center gap-3">
          <picture>
            <source srcSet="/porfolio/me-96.webp 1x, /porfolio/me-192.webp 2x" type="image/webp" />
            <img
              src="/porfolio/me-192.jpg"
              alt={SITE.fullName}
              width={48}
              height={48}
              fetchPriority="high"
              className="size-12 rounded-full object-cover ring-1 ring-border"
            />
          </picture>
          <p className="text-[0.9375rem] leading-snug">
            <span className="font-semibold">{SITE.fullName}</span>
            <br />
            <span className="text-muted-foreground">{t("hero.status")}</span>
          </p>
        </div>

        <h1 className="mt-8 max-w-[20ch] text-[clamp(2.25rem,5.2vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
          {t("hero.title")}
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{t("hero.lead")}</p>
        <p className="mt-5">
          <a
            href={CERTIFICATION.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
          >
            <BadgeCheck className="size-5 shrink-0" aria-hidden />
            <span lang="en">{CERTIFICATION.name}</span>
            <span className="sr-only"> ({t("projects.new_tab")})</span>
          </a>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(t("cta.email_subject"))}`}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Mail className="size-[18px]" aria-hidden />
            {t("cta.email")}
          </a>
          <Link
            to={lp("/porfolio/lab")}
            className="inline-flex h-12 items-center rounded-lg border border-input px-5 font-semibold hover:bg-secondary"
          >
            {t("cta.lab")}
          </Link>
          <a
            href="/porfolio/jonathanlopezresumee.pdf"
            download
            className="inline-flex h-12 items-center gap-2 rounded-lg px-3 font-medium text-muted-foreground hover:text-foreground"
          >
            <Download className="size-[18px]" aria-hidden />
            {t("cta.resume")}
          </a>
        </div>
      </div>

      <LiveChains />
    </section>
  );
}
