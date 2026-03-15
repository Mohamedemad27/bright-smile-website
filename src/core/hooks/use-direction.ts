import { useSettingsStore } from "@/stores/settings-store";

/**
 * Returns the current text direction ("ltr" or "rtl")
 * and a boolean `isRtl` for convenience.
 */
export function useDirection(): { dir: "ltr" | "rtl"; isRtl: boolean } {
  const locale = useSettingsStore((s) => s.locale);
  const isRtl = locale === "ar";
  return { dir: isRtl ? "rtl" : "ltr", isRtl };
}
