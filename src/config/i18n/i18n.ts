import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "@/config/i18n/en.json";
import ar from "@/config/i18n/ar.json";

const STORAGE_KEY = "bs_locale";

/**
 * Apply the `dir` and `lang` attributes on <html> for the given locale.
 */
function applyDirection(lng: string): void {
  const dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.setAttribute("dir", dir);
  document.documentElement.setAttribute("lang", lng);
}

await i18next
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage"],
      lookupLocalStorage: STORAGE_KEY,
      caches: ["localStorage"],
    },
  });

// Set initial direction
applyDirection(i18next.language);

// Update direction whenever language changes
i18next.on("languageChanged", (lng: string) => {
  applyDirection(lng);
});

export { i18next };
