import { useLayoutEffect } from "react";
import { Outlet } from "react-router-dom";
import { useLocale } from "../hooks/useLocale";
import { useTranslation } from "react-i18next";
import useMobileDrawer from "../hooks/useMobileDrawer";
import Header from "../components/organisms/Header/Header";
import MobileMenu from "../components/organisms/MobileMenu/MobileMenu";
import Footer from "../components/organisms/Footer/Footer";

export default function MainLayout() {
  const drawer = useMobileDrawer();
  const { t, i18n } = useTranslation();
  const { lang } = useLocale();

  // Client-side navigation between /porfolio and /porfolio/es switches the language before paint.
  useLayoutEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
  }, [i18n, lang]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a href="#main" className="skip-link">{t("header.skip")}</a>
      <Header {...drawer} />
      <MobileMenu {...drawer} />
      <main id="main" tabIndex={-1} className="min-h-[100svh] flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
