import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../locales/en.json";
import es from "../locales/es.json";
import { langFromPath } from "./locale";

// The URL decides the language (/porfolio/es/...), so server and client always agree.
const initial = typeof window !== "undefined" ? langFromPath(window.location.pathname) : "en";

i18n.use(initReactI18next).init({
  lng: initial,
  fallbackLng: "en",
  supportedLngs: ["en", "es"],
  interpolation: { escapeValue: false },
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
});

// Keep <html lang> in sync for screen readers, hyphenation and search engines.
const syncLang = (lng: string) => {
  if (typeof document !== "undefined") document.documentElement.lang = lng === "es" ? "es" : "en";
};
syncLang(initial);
i18n.on("languageChanged", syncLang);

export default i18n;
