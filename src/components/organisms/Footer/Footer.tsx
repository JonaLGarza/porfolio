import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SITE } from "../../../seo/site";
import { useLocale } from "../../../hooks/useLocale";

export default function Footer() {
  const { t } = useTranslation();
  const { lp } = useLocale();
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold tracking-tight">{SITE.fullName}</p>
          <p className="mt-1 text-muted-foreground">{t("footer.role")}</p>
          <a href={`mailto:${SITE.email}`} className="mt-4 inline-block font-medium text-primary underline-offset-4 hover:underline">
            {SITE.email}
          </a>
        </div>
        <nav aria-label={t("footer.site")}>
          <p className="text-sm font-semibold">{t("footer.site")}</p>
          <ul className="mt-2 text-muted-foreground">
            <li><Link className="inline-block py-1.5 hover:text-foreground" to={lp("/porfolio")}>{t("header.home")}</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-foreground" to={lp("/porfolio/projects")}>{t("header.projects")}</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-foreground" to={lp("/porfolio/lab")}>{t("header.lab")}</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-foreground" to={lp("/porfolio/contact")}>{t("header.contact")}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold">{t("footer.elsewhere")}</p>
          <ul className="mt-2 text-muted-foreground">
            <li><a className="inline-block py-1.5 hover:text-foreground" href="https://www.linkedin.com/in/jonathanlgarza" rel="me noopener noreferrer" target="_blank">LinkedIn</a></li>
            <li><a className="inline-block py-1.5 hover:text-foreground" href="https://github.com/JonaLGarza" rel="me noopener noreferrer" target="_blank">GitHub</a></li>
            <li><a className="inline-block py-1.5 hover:text-foreground" href="/porfolio/jonathanlopezresumee.pdf" download>{t("cta.resume_short")}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-5 pb-10 text-sm text-muted-foreground sm:px-8">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {t("footer.built")}{" "}
          <a className="underline underline-offset-4 hover:text-foreground" href="https://github.com/JonaLGarza/porfolio" target="_blank" rel="noopener noreferrer">
            {t("footer.source")}
          </a>
        </p>
      </div>
    </footer>
  );
}
