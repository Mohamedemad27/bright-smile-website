const KEYS = {
  ACCESS_TOKEN: "bs_access_token",
  REFRESH_TOKEN: "bs_refresh_token",
  DARK_MODE: "bs_dark_mode",
  LOCALE: "bs_locale",
} as const;

function get(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function set(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage full or unavailable — silently ignore
  }
}

function remove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export const storageService = {
  /* ─── Tokens ─── */
  getAccessToken: (): string | null => get(KEYS.ACCESS_TOKEN),
  setAccessToken: (token: string): void => set(KEYS.ACCESS_TOKEN, token),
  removeAccessToken: (): void => remove(KEYS.ACCESS_TOKEN),

  getRefreshToken: (): string | null => get(KEYS.REFRESH_TOKEN),
  setRefreshToken: (token: string): void => set(KEYS.REFRESH_TOKEN, token),
  removeRefreshToken: (): void => remove(KEYS.REFRESH_TOKEN),

  setTokens: (access: string, refresh: string): void => {
    set(KEYS.ACCESS_TOKEN, access);
    set(KEYS.REFRESH_TOKEN, refresh);
  },

  clearTokens: (): void => {
    remove(KEYS.ACCESS_TOKEN);
    remove(KEYS.REFRESH_TOKEN);
  },

  /* ─── Dark Mode ─── */
  getDarkMode: (): boolean => get(KEYS.DARK_MODE) === "true",
  setDarkMode: (enabled: boolean): void => set(KEYS.DARK_MODE, String(enabled)),

  /* ─── Locale ─── */
  getLocale: (): "en" | "ar" => {
    const stored = get(KEYS.LOCALE);
    return stored === "ar" ? "ar" : "en";
  },
  setLocale: (locale: "en" | "ar"): void => set(KEYS.LOCALE, locale),
} as const;
