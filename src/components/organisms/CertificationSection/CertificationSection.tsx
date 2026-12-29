import { useTranslation } from "react-i18next";
import { CERTIFICATION } from "../../../seo/site";

export default function CertificationSection() {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="cert-title" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <h2 id="cert-title" className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold">
        {t("certification.heading")}
      </h2>
      <div className="mt-8 grid gap-8 border-y border-border py-7 md:grid-cols-2 md:items-center md:gap-10">
        <img
          src="/porfolio/sanity-certificate.webp"
          alt={t("certification.imageAlt")}
          width={960}
          height={562}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-xl ring-1 ring-border"
        />
        <div>
          <h3 lang="en" className="text-xl font-semibold leading-snug">{CERTIFICATION.name}</h3>
          <p className="mt-1 text-muted-foreground">
            {CERTIFICATION.issuer} · <time dateTime={CERTIFICATION.issued}>{t("certification.issued")}</time>
          </p>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">{t("certification.description")}</p>
          <a
            href={CERTIFICATION.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("certification.verify")}
            <span className="sr-only"> ({t("projects.new_tab")})</span>
          </a>
        </div>
      </div>
    </section>
  );
}
