import { create } from "zustand";
import { i18next } from "@/config/i18n/i18n";
import { storageService } from "@/core/storage/storage-service";

interface SettingsState {
  darkMode: boolean;
  locale: "en" | "ar";
  toggleDarkMode: () => void;
  setLocale: (locale: "en" | "ar") => void;
  hydrate: () => void;
}

function applyDarkMode(enabled: boolean): void {
  if (enabled) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

function applyLocale(locale: "en" | "ar"): void {
  i18next.changeLanguage(locale);
  document.documentElement.setAttribute("dir", locale === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", locale);
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  darkMode: false,
  locale: "en",

  toggleDarkMode: () => {
    const next = !get().darkMode;
    storageService.setDarkMode(next);
    applyDarkMode(next);
    set({ darkMode: next });
  },

  setLocale: (locale: "en" | "ar") => {
    storageService.setLocale(locale);
    applyLocale(locale);
    set({ locale });
  },

  hydrate: () => {
    const darkMode = storageService.getDarkMode();
    const locale = storageService.getLocale();

    applyDarkMode(darkMode);
    applyLocale(locale);

    set({ darkMode, locale });
  },
}));
