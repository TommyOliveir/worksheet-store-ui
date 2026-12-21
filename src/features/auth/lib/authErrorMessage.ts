import { ApiError } from "@/shared/api/client";

const UNKNOWN_ERROR = "Something went wrong. Please try again.";

type StatusMessages = Partial<Record<number, string>>;

// Statuses whose API message isn't written for people. Any other ApiError
// keeps its message ("Invalid credentials", "Email already registered", ...).
const AUTH_STATUS_MESSAGES: StatusMessages = {
  429: "Too many attempts. Please wait a few minutes and try again.",
};

// The routes that send an email answer 503 when it can't go out.
const EMAIL_STATUS_MESSAGES: StatusMessages = {
  ...AUTH_STATUS_MESSAGES,
  503: "We can't send emails right now. Please try again later.",
};

function messageFor(
  error: unknown,
  statusMessages: StatusMessages,
): string | null {
  if (!error) {
    return null;
  }

  if (!(error instanceof ApiError)) {
    return UNKNOWN_ERROR;
  }

  return statusMessages[error.status] ?? error.message;
}

// The message an auth form shows for a failed sign-in or sign-up, or null
// when there is no error.
export function authErrorMessage(error: unknown): string | null {
  return messageFor(error, AUTH_STATUS_MESSAGES);
}

// The same for the requests that send an email (verification, reset).
export function emailErrorMessage(error: unknown): string | null {
  return messageFor(error, EMAIL_STATUS_MESSAGES);
}
