import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';

import { ENDPOINTS } from '@/core/api/endpoints';
import {
  ApiError,
  NetworkError,
  UnauthorizedError,
} from '@/core/errors/api-error';
import type { FieldErrors } from '@/core/types';

const TOKEN_KEY = 'auth_tokens';

/* ─── Token helpers ─── */

function getStoredTokens(): { access: string; refresh: string } | null {
  try {
    const raw = localStorage.getItem(TOKEN_KEY);
    return raw ? (JSON.parse(raw) as { access: string; refresh: string }) : null;
  } catch {
    return null;
  }
}

export function setStoredTokens(access: string, refresh: string): void {
  localStorage.setItem(TOKEN_KEY, JSON.stringify({ access, refresh }));
}

export function clearStoredTokens(): void {
  localStorage.removeItem(TOKEN_KEY);
}

/* ─── Error parser ─── */

function parseApiError(error: AxiosError): ApiError {
  if (!error.response) {
    return new NetworkError();
  }

  const status = error.response.status;
  const data = error.response.data as Record<string, unknown> | undefined;

  if (status === 401) {
    return new UnauthorizedError();
  }

  const detail =
    (data?.detail as string) ??
    (data?.message as string) ??
    (data?.error as string) ??
    'Something went wrong';

  const fieldErrors: FieldErrors = {};
  if (data && typeof data === 'object') {
    for (const [key, value] of Object.entries(data)) {
      if (key === 'detail' || key === 'message' || key === 'error') continue;
      if (Array.isArray(value)) {
        fieldErrors[key] = value.map(String);
      }
    }
  }

  return new ApiError(detail, status, detail, fieldErrors);
}

/* ─── Axios instance ─── */

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null): void {
  failedQueue.forEach(({ resolve, reject }) => {
    if (token) resolve(token);
    else reject(error);
  });
  failedQueue = [];
}

const instance: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/* Attach access token */
instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const tokens = getStoredTokens();
  if (tokens?.access) {
    config.headers.Authorization = `Bearer ${tokens.access}`;
  }
  return config;
});

/* Handle 401 → refresh */
instance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      const tokens = getStoredTokens();

      if (!tokens?.refresh) {
        clearStoredTokens();
        return Promise.reject(parseApiError(error));
      }

      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((newAccess) => {
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return instance(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post<{ access: string; refresh?: string }>(
          `/api${ENDPOINTS.tokenRefresh}`,
          { refresh: tokens.refresh },
        );

        const newAccess = data.access;
        const newRefresh = data.refresh ?? tokens.refresh;
        setStoredTokens(newAccess, newRefresh);

        processQueue(null, newAccess);

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return instance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        clearStoredTokens();
        return Promise.reject(parseApiError(error));
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(parseApiError(error));
  },
);

/* ─── Typed public API ─── */

export const apiClient = {
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await instance.get<T>(url, config);
    return response.data;
  },

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await instance.post<T>(url, data, config);
    return response.data;
  },

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await instance.put<T>(url, data, config);
    return response.data;
  },

  async patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await instance.patch<T>(url, data, config);
    return response.data;
  },

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await instance.delete<T>(url, config);
    return response.data;
  },
};
