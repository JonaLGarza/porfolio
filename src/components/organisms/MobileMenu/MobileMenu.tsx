import { useEffect, useRef, type RefObject } from "react";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAV } from "../Header/Header";
import { useLocale } from "../../../hooks/useLocale";
import { LanguageSwitcher } from "../../molecules/LanguageSwitcher/LanguageSwitcher";
import { ThemeToggle } from "../../molecules/ThemeToggle/ThemeToggle";

type MobileMenuProps = {
  menuOpen: boolean;
  menuRef: RefObject<HTMLDivElement | null>;
  closeMenu: () => void;
};

export default function MobileMenu({ menuOpen, menuRef, closeMenu }: MobileMenuProps) {
  const { t } = useTranslation();
  const { lp } = useLocale();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Keep Tab inside the dialog while it is open.
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !menuRef.current) return;
      const items = menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.removeEventListener("keydown", trap);
      document.body.style.overflow = prev;
      // Return focus to the control that opened the menu.
      opener?.focus?.();
    };
  }, [menuOpen, menuRef]);

  if (!menuOpen) return null;

  const links = [{ to: "/porfolio", key: "header.home" }, ...NAV];

  return (
    <div
      id="mobile-menu"
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label={t("header.menu")}
      className="fixed inset-0 z-50 flex flex-col bg-background px-5 pb-8 md:hidden"
    >
      <div className="flex h-16 items-center justify-end">
        <button
          ref={closeRef}
          type="button"
          onClick={closeMenu}
          className="inline-flex h-10 items-center gap-2 rounded-md px-3 font-medium hover:bg-secondary"
        >
          <X className="size-5" aria-hidden />
          {t("header.close")}
        </button>
      </div>
      <nav aria-label={t("header.nav")}>
        <ul className="divide-y divide-border border-y border-border">
          {links.map((item) => (
            <li key={item.to}>
              <NavLink
                to={lp(item.to)}
                end={item.to === "/porfolio"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-4 text-2xl tracking-tight ${isActive ? "font-semibold" : "text-muted-foreground"}`
                }
              >
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto flex items-center justify-between gap-4">
        <LanguageSwitcher />
        <ThemeToggle withLabel />
      </div>
    </div>
  );
}
