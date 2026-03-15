import { useSettingsStore } from "@/stores/settings-store";

/**
 * Convenience hook that exposes the full settings store.
 * Use selectors for performance-critical components:
 *   const darkMode = useSettings(s => s.darkMode);
 */
export function useSettings(): ReturnType<typeof useSettingsStore.getState>;
export function useSettings<T>(
  selector: (state: ReturnType<typeof useSettingsStore.getState>) => T,
): T;
export function useSettings<T>(
  selector?: (state: ReturnType<typeof useSettingsStore.getState>) => T,
) {
  if (selector) {
    return useSettingsStore(selector);
  }
  return useSettingsStore();
}
