import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { GoogleCredentialButton } from "./GoogleCredentialButton";

vi.mock("@/shared/constants/google", () => ({ GOOGLE_CLIENT_ID: "client-id" }));

interface IMockGoogleLoginProps {
  onSuccess: (response: { credential?: string }) => void;
  onError: () => void;
}

// Google's real button is a cross-origin iframe; these buttons stand in for
// the outcomes of its popup.
vi.mock("@react-oauth/google", () => ({
  GoogleOAuthProvider: ({ children }: { children: ReactNode }) => children,
  GoogleLogin: ({ onSuccess, onError }: IMockGoogleLoginProps) => (
    <>
      <button onClick={() => onSuccess({ credential: "google-credential" })}>
        Google success
      </button>
      <button onClick={() => onSuccess({})}>Google without credential</button>
      <button onClick={onError}>Google error</button>
    </>
  ),
}));

function renderButton(
  overrides: Partial<Parameters<typeof GoogleCredentialButton>[0]> = {},
) {
  const props = {
    mode: "signup" as const,
    onCredential: vi.fn(),
    isPending: false,
    errorMessage: null,
    ...overrides,
  };
  render(<GoogleCredentialButton {...props} />);
  return { ...props, user: userEvent.setup() };
}

describe("GoogleCredentialButton", () => {
  it("should hand Google's credential to the caller", async () => {
    const { user, onCredential } = renderButton();

    await user.click(screen.getByRole("button", { name: "Google success" }));

    expect(onCredential).toHaveBeenCalledWith("google-credential");
  });

  it.each(["Google without credential", "Google error"])(
    "should report a failed popup (%s)",
    async (outcome) => {
      const { user, onCredential } = renderButton();

      await user.click(screen.getByRole("button", { name: outcome }));

      expect(
        screen.getByText("Google sign-in was cancelled or failed."),
      ).toBeTruthy();
      expect(onCredential).not.toHaveBeenCalled();
    },
  );

  it("should show the caller's error and pending state", () => {
    renderButton({ isPending: true, errorMessage: "Too many attempts." });

    expect(screen.getByText("Signing in...")).toBeTruthy();
    expect(screen.getByText("Too many attempts.")).toBeTruthy();
  });
});
