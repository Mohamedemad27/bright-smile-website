import type { FieldErrors } from "@/core/types";

/**
 * Base class for all API-related errors.
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly detail: string;
  public readonly fieldErrors: FieldErrors;

  constructor(
    message: string,
    statusCode: number = 0,
    detail: string = "",
    fieldErrors: FieldErrors = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.detail = detail;
    this.fieldErrors = fieldErrors;
  }
}

/**
 * Thrown when there is no network connectivity or the request times out.
 */
export class NetworkError extends ApiError {
  constructor(message: string = "Network error. Please check your connection.") {
    super(message, 0);
    this.name = "NetworkError";
  }
}

/**
 * Thrown when the server responds with 401 Unauthorized
 * and token refresh has already been attempted.
 */
export class UnauthorizedError extends ApiError {
  constructor(message: string = "Session expired. Please log in again.") {
    super(message, 401);
    this.name = "UnauthorizedError";
  }
}

/**
 * Thrown when the server responds with a 2FA challenge (e.g. 202 or custom status).
 */
export class TwoFactorRequiredError extends ApiError {
  public readonly tempToken: string;

  constructor(tempToken: string, message: string = "Two-factor authentication required.") {
    super(message, 202);
    this.name = "TwoFactorRequiredError";
    this.tempToken = tempToken;
  }
}
