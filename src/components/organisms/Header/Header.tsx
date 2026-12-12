import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocale } from "../../../hooks/useLocale";
import { Monogram } from "../../atoms/Monogram/Monogram";
import { LanguageSwitcher } from "../../molecules/LanguageSwitcher/LanguageSwitcher";
import { ThemeToggle } from "../../molecules/ThemeToggle/ThemeToggle";

type HeaderProps = {
  menuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
};

export const NAV = [
  { to: "/porfolio/projects", key: "header.projects" },
  { to: "/porfolio/lab", key: "header.lab" },
  { to: "/porfolio/contact", key: "header.contact" },
] as const;

export default function Header({ menuOpen, toggleMenu }: HeaderProps) {
  const { t } = useTranslation();
  const { lp } = useLocale();
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-5 sm:px-8">
        <Link to={lp("/porfolio")} className="flex items-center gap-2.5 rounded-md font-semibold tracking-tight">
          <Monogram className="size-8" />
          <span className="text-[1.0625rem]">Jonathan López</span>
        </Link>

        <nav aria-label={t("header.nav")} className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={lp(item.to)}
                  className={({ isActive }) =>
                    `inline-flex h-10 items-center rounded-md px-3 text-[0.9375rem] ${
                      isActive ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                    }`
                  }
                >
                  {t(item.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:ml-0 md:flex">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="ml-auto inline-flex h-10 items-center gap-2 rounded-md px-3 text-[0.9375rem] font-medium hover:bg-secondary md:hidden"
        >
          <Menu className="size-5" aria-hidden />
          {t("header.menu")}
        </button>
      </div>
    </header>
  );
}
