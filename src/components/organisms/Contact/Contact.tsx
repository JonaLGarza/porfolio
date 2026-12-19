import { useState } from "react";
import { Check, Copy, Download, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../../atoms/BrandIcons";
import { useTranslation } from "react-i18next";
import { SITE } from "../../../seo/site";

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const others = [
    { href: "https://www.linkedin.com/in/jonathanlgarza", label: "LinkedIn", detail: "in/jonathanlgarza", Icon: LinkedinIcon, external: true },
    { href: "https://github.com/JonaLGarza", label: "GitHub", detail: "JonaLGarza", Icon: GithubIcon, external: true },
    { href: "tel:+528442467668", label: t("contact.phone"), detail: "+52 844 246 7668", Icon: Phone },
    { href: "/porfolio/jonathanlopezresumee.pdf", label: t("cta.resume_short"), detail: t("contact.resume_detail"), Icon: Download, download: true },
  ];

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-12 pb-8 sm:px-8 md:pt-20">
      <h1 className="max-w-[16ch] text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        {t("contact.heading")}
      </h1>
      <p className="mt-6 max-w-[58ch] text-lg text-muted-foreground">{t("contact.body")}</p>

      <div className="mt-10 rounded-xl border border-border bg-card p-6 sm:p-8">
        <p className="text-sm font-semibold text-muted-foreground">{t("contact.email_label")}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(t("cta.email_subject"))}`}
            className="break-all text-[clamp(1.25rem,3.4vw,2rem)] font-semibold tracking-tight text-primary underline-offset-4 hover:underline"
          >
            {SITE.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-input px-3 text-sm font-medium hover:bg-secondary"
          >
            {copied ? <Check className="size-4 text-signal" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            {copied ? t("contact.copied") : t("contact.copy")}
          </button>
          <span className="sr-only" aria-live="polite">{copied ? t("contact.copied") : ""}</span>
        </div>
        <a
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(t("cta.email_subject"))}`}
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Mail className="size-[18px]" aria-hidden />
          {t("cta.email")}
        </a>
        <p className="mt-6 text-muted-foreground">{t("contact.location")}</p>
      </div>

      <h2 className="mt-14 text-xl font-semibold">{t("contact.other")}</h2>
      <ul className="mt-4 grid border-t border-border sm:grid-cols-2">
        {others.map(({ href, label, detail, Icon, external, download }) => (
          <li key={label} className="border-b border-border">
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "me noopener noreferrer" } : {})}
              {...(download ? { download: true } : {})}
              className="flex items-center gap-4 py-5 pr-4 hover:text-primary"
            >
              <Icon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
              <span>
                <span className="block font-semibold">{label}</span>
                <span className="block text-sm text-muted-foreground">{detail}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
