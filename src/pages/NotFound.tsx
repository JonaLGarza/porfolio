import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLocale } from "../hooks/useLocale";
import Seo from "../seo/Seo";

export default function NotFound() {
  const { t } = useTranslation();
  const { lp } = useLocale();
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-16 pb-8 sm:px-8 md:pt-24">
      <Seo path="" noindex title={`${t("notfound.title")} — Jonathan López`} />
      <p className="font-mono text-muted-foreground">404</p>
      <h1 className="mt-2 text-[clamp(2rem,4.5vw,3rem)] font-semibold tracking-tight">{t("notfound.title")}</h1>
      <p className="mt-4 max-w-[55ch] text-lg text-muted-foreground">{t("notfound.body")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to={lp("/porfolio")} className="inline-flex h-12 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90">
          {t("notfound.home")}
        </Link>
        <Link to={lp("/porfolio/projects")} className="inline-flex h-12 items-center rounded-lg border border-input px-5 font-semibold hover:bg-secondary">
          {t("header.projects")}
        </Link>
      </div>
    </section>
  );
}
