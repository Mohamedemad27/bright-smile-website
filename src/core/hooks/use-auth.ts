import { useAuthStore } from "@/stores/auth-store";

/**
 * Convenience hook that exposes the full auth store.
 * Use selectors for performance-critical components:
 *   const user = useAuth(s => s.user);
 */
export function useAuth(): ReturnType<typeof useAuthStore.getState>;
export function useAuth<T>(selector: (state: ReturnType<typeof useAuthStore.getState>) => T): T;
export function useAuth<T>(selector?: (state: ReturnType<typeof useAuthStore.getState>) => T) {
  if (selector) {
    return useAuthStore(selector);
  }
  return useAuthStore();
}
