import type { AxiosError } from "axios";
import type { FieldErrors } from "@/core/types";
import { ApiError, NetworkError } from "@/core/errors/api-error";

interface ParsedError {
  message: string;
  detail: string;
  fieldErrors: FieldErrors;
  statusCode: number;
}

/**
 * Parses an Axios error (or unknown throwable) into a structured object.
 */
export function parseApiError(error: unknown): ParsedError {
  // Network / timeout errors
  if (isAxiosError(error) && !error.response) {
    return {
      message: "Network error. Please check your connection.",
      detail: "",
      fieldErrors: {},
      statusCode: 0,
    };
  }

  if (isAxiosError(error) && error.response) {
    const { status, data } = error.response;
    const body = data as Record<string, unknown> | undefined;

    const detail = extractString(body, "detail") ?? "";
    const message =
      extractString(body, "message") ??
      extractString(body, "detail") ??
      extractString(body, "error") ??
      `Request failed with status ${status}`;

    const fieldErrors = extractFieldErrors(body);

    return { message, detail, fieldErrors, statusCode: status };
  }

  if (error instanceof ApiError) {
    return {
      message: error.message,
      detail: error.detail,
      fieldErrors: error.fieldErrors,
      statusCode: error.statusCode,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      detail: "",
      fieldErrors: {},
      statusCode: 0,
    };
  }

  return {
    message: "An unexpected error occurred.",
    detail: "",
    fieldErrors: {},
    statusCode: 0,
  };
}

/**
 * Convenience: parse and throw an ApiError (or NetworkError).
 */
export function throwParsedError(error: unknown): never {
  const parsed = parseApiError(error);

  if (parsed.statusCode === 0) {
    throw new NetworkError(parsed.message);
  }

  throw new ApiError(parsed.message, parsed.statusCode, parsed.detail, parsed.fieldErrors);
}

/* ─── Helpers ─── */

function isAxiosError(error: unknown): error is AxiosError {
  return typeof error === "object" && error !== null && "isAxiosError" in error;
}

function extractString(
  obj: Record<string, unknown> | undefined,
  key: string,
): string | undefined {
  if (!obj || typeof obj[key] !== "string") return undefined;
  return obj[key] as string;
}

function extractFieldErrors(body: Record<string, unknown> | undefined): FieldErrors {
  if (!body) return {};

  const errors: FieldErrors = {};

  for (const [key, value] of Object.entries(body)) {
    // Skip meta fields
    if (["detail", "message", "error", "status", "status_code"].includes(key)) continue;

    if (Array.isArray(value) && value.every((v) => typeof v === "string")) {
      errors[key] = value as string[];
    } else if (typeof value === "string") {
      errors[key] = [value];
    }
  }

  return Object.keys(errors).length > 0 ? errors : {};
}
