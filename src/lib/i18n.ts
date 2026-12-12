import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from '../locales/en.json';
import es from '../locales/es.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: import.meta.env.DEV && import.meta.env.MODE !== 'test',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    supportedLngs: ['en', 'es'],
    nonExplicitSupportedLngs: true,
    detection: { order: ['localStorage', 'navigator'], caches: ['localStorage'] },
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
  });

// Keep <html lang> in sync for screen readers, hyphenation and search engines.
const syncLang = (lng: string) => {
  if (typeof document !== 'undefined') document.documentElement.lang = lng.startsWith('es') ? 'es' : 'en';
};
syncLang(i18n.resolvedLanguage ?? 'en');
i18n.on('languageChanged', syncLang);

export default i18n;