import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "sonner";

import "@/index.css";
import "@/config/i18n/i18n";
import { useSettingsStore } from "@/stores/settings-store";
import App from "@/App";

/* ─── Hydrate persisted settings before first render ─── */
useSettingsStore.getState().hydrate();

/* ─── TanStack Query client ─── */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

/* ─── Google OAuth client ID ─── */
const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? "";

/* ─── Render ─── */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <GoogleOAuthProvider clientId={googleClientId}>
        <App />
        <Toaster
          position="top-center"
          richColors
          closeButton
          toastOptions={{
            className: "font-body",
          }}
        />
      </GoogleOAuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);
