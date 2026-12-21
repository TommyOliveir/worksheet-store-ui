import { describe, expect, it } from "vitest";
import { ApiError } from "@/shared/api/client";
import { authErrorMessage, emailErrorMessage } from "./authErrorMessage";

describe("authErrorMessage", () => {
  it("should return null when there is no error", () => {
    expect(authErrorMessage(null)).toBeNull();
    expect(authErrorMessage(undefined)).toBeNull();
  });

  it("should replace the throttler's message on a 429", () => {
    expect(
      authErrorMessage(
        new ApiError(429, "ThrottlerException: Too Many Requests"),
      ),
    ).toBe("Too many attempts. Please wait a few minutes and try again.");
  });

  it("should keep the API's message for other statuses", () => {
    expect(authErrorMessage(new ApiError(401, "Invalid credentials"))).toBe(
      "Invalid credentials",
    );
  });

  it("should fall back to a generic message for non-API errors", () => {
    expect(authErrorMessage(new TypeError("Failed to fetch"))).toBe(
      "Something went wrong. Please try again.",
    );
  });
});

describe("emailErrorMessage", () => {
  it("should explain a 503 as email being unavailable", () => {
    expect(
      emailErrorMessage(new ApiError(503, "Email is not configured")),
    ).toBe("We can't send emails right now. Please try again later.");
  });

  it("should share the rate limit message with the auth forms", () => {
    expect(emailErrorMessage(new ApiError(429, "Too Many Requests"))).toBe(
      "Too many attempts. Please wait a few minutes and try again.",
    );
  });

  it("should keep the API's message for an invalid link", () => {
    expect(
      emailErrorMessage(
        new ApiError(400, "This link is invalid or has expired"),
      ),
    ).toBe("This link is invalid or has expired");
  });

  it("should return null when there is no error", () => {
    expect(emailErrorMessage(null)).toBeNull();
  });
});

describe("authErrorMessage and 503", () => {
  it("should keep the API's own 503 message for sign-in errors", () => {
    expect(
      authErrorMessage(new ApiError(503, "Google sign-in is not configured")),
    ).toBe("Google sign-in is not configured");
  });
});
