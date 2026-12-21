import { ApiError } from "@/shared/api/client";

const UNKNOWN_ERROR = "Something went wrong. Please try again.";

// Statuses whose API message isn't written for people. Any other ApiError
// keeps its message ("Invalid credentials", "Email already registered", ...).
const STATUS_MESSAGES: Partial<Record<number, string>> = {
  429: "Too many attempts. Please wait a few minutes and try again.",
};

// The message an auth form shows for a failed sign-in or sign-up, or null
// when there is no error.
export function authErrorMessage(error: unknown): string | null {
  if (!error) {
    return null;
  }

  if (!(error instanceof ApiError)) {
    return UNKNOWN_ERROR;
  }

  return STATUS_MESSAGES[error.status] ?? error.message;
}
