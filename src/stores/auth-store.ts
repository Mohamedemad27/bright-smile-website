import { create } from "zustand";
import { apiClient, setStoredTokens, clearStoredTokens } from "@/core/api/api-client";
import { ENDPOINTS } from "@/core/api/endpoints";
import { TwoFactorRequiredError } from "@/core/errors/api-error";
import type { User, FieldErrors } from "@/core/types";

type AuthStatus =
  | "initial"
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "requires2fa"
  | "registered"
  | "otpSent"
  | "error";

interface AuthState {
  status: AuthStatus;
  user: User | null;
  tempToken: string | null;
  errorMessage: string | null;
  fieldErrors: FieldErrors;
  registeredEmail: string | null;

  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  login2fa: (code: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone?: string;
  }) => Promise<void>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  requestOtp: (email: string) => Promise<void>;
  loginWithGoogle: (credential: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  status: "initial",
  user: null,
  tempToken: null,
  errorMessage: null,
  fieldErrors: {},
  registeredEmail: null,

  checkAuth: async () => {
    set({ status: "loading" });
    try {
      const user = await apiClient.get<User>(ENDPOINTS.profile);
      set({ status: "authenticated", user });
    } catch {
      set({ status: "unauthenticated", user: null });
    }
  },

  login: async (email: string, password: string) => {
    set({ status: "loading", errorMessage: null, fieldErrors: {} });
    try {
      const data = await apiClient.post<{
        access: string;
        refresh: string;
        user?: User;
        temp_token?: string;
        requires_2fa?: boolean;
      }>(ENDPOINTS.login, { email, password });

      if (data.requires_2fa && data.temp_token) {
        set({ status: "requires2fa", tempToken: data.temp_token });
        return;
      }

      setStoredTokens(data.access, data.refresh);
      set({
        status: "authenticated",
        user: data.user ?? null,
        tempToken: null,
      });

      // Fetch full profile if user was not included in login response
      if (!data.user) {
        const user = await apiClient.get<User>(ENDPOINTS.profile);
        set({ user });
      }
    } catch (error) {
      if (error instanceof TwoFactorRequiredError) {
        set({ status: "requires2fa", tempToken: error.tempToken });
        return;
      }
      const msg = error instanceof Error ? error.message : "Login failed";
      const fieldErrors =
        error && typeof error === "object" && "fieldErrors" in error
          ? ((error as { fieldErrors: FieldErrors }).fieldErrors)
          : {};
      set({ status: "error", errorMessage: msg, fieldErrors });
    }
  },

  login2fa: async (code: string) => {
    const { tempToken } = get();
    set({ status: "loading", errorMessage: null, fieldErrors: {} });
    try {
      const data = await apiClient.post<{
        access: string;
        refresh: string;
        user?: User;
      }>(ENDPOINTS.login2fa, { temp_token: tempToken, code });

      setStoredTokens(data.access, data.refresh);
      set({
        status: "authenticated",
        user: data.user ?? null,
        tempToken: null,
      });

      if (!data.user) {
        const user = await apiClient.get<User>(ENDPOINTS.profile);
        set({ user });
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "2FA verification failed";
      set({ status: "requires2fa", errorMessage: msg });
    }
  },

  register: async (payload) => {
    set({ status: "loading", errorMessage: null, fieldErrors: {} });
    try {
      await apiClient.post(ENDPOINTS.registerPatient, payload);
      set({ status: "registered", registeredEmail: payload.email });
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Registration failed";
      const fieldErrors =
        error && typeof error === "object" && "fieldErrors" in error
          ? ((error as { fieldErrors: FieldErrors }).fieldErrors)
          : {};
      set({ status: "error", errorMessage: msg, fieldErrors });
    }
  },

  verifyOtp: async (email: string, otp: string) => {
    set({ status: "loading", errorMessage: null, fieldErrors: {} });
    try {
      const data = await apiClient.post<{
        access: string;
        refresh: string;
        user?: User;
      }>(ENDPOINTS.verifyOtp, { email, otp });

      setStoredTokens(data.access, data.refresh);
      set({
        status: "authenticated",
        user: data.user ?? null,
        registeredEmail: null,
      });

      if (!data.user) {
        const user = await apiClient.get<User>(ENDPOINTS.profile);
        set({ user });
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "OTP verification failed";
      set({ status: "error", errorMessage: msg });
    }
  },

  requestOtp: async (email: string) => {
    set({ errorMessage: null });
    try {
      await apiClient.post(ENDPOINTS.requestOtp, { email });
      set({ status: "otpSent" });
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Failed to send OTP";
      set({ errorMessage: msg });
    }
  },

  loginWithGoogle: async (credential: string) => {
    set({ status: "loading", errorMessage: null, fieldErrors: {} });
    try {
      const data = await apiClient.post<{
        access: string;
        refresh: string;
        user?: User;
      }>(ENDPOINTS.googleAuthPatient, { credential });

      setStoredTokens(data.access, data.refresh);
      set({
        status: "authenticated",
        user: data.user ?? null,
      });

      if (!data.user) {
        const user = await apiClient.get<User>(ENDPOINTS.profile);
        set({ user });
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Google login failed";
      set({ status: "error", errorMessage: msg });
    }
  },

  logout: async () => {
    try {
      await apiClient.post(ENDPOINTS.logout);
    } catch {
      // Proceed with local cleanup regardless
    }
    clearStoredTokens();
    set({
      status: "unauthenticated",
      user: null,
      tempToken: null,
      errorMessage: null,
      fieldErrors: {},
      registeredEmail: null,
    });
  },

  clearError: () => {
    set({ errorMessage: null, fieldErrors: {} });
  },
}));
