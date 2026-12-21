import { describe, expect, it } from "vitest";
import { ApiError } from "@/shared/api/client";
import { authErrorMessage } from "./authErrorMessage";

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
