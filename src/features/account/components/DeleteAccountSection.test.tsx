import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ApiError } from "@/shared/api/client";
import { createAuthUser } from "@/shared/test-fixtures/userFixtures";
import { DeleteAccountSection } from "./DeleteAccountSection";

const hook = vi.hoisted(() => ({
  deleteAccount: vi.fn(),
  isDeleting: false,
  deleteError: null as unknown,
  resetDeleteError: vi.fn(),
}));

vi.mock("@/features/account/hooks/useDeleteAccount", () => ({
  useDeleteAccount: () => hook,
}));

describe("DeleteAccountSection", () => {
  beforeEach(() => {
    hook.deleteAccount.mockReset();
    hook.resetDeleteError.mockReset();
    hook.isDeleting = false;
    hook.deleteError = null;
  });

  it("should open the confirmation and send the confirmed payload", async () => {
    const user = userEvent.setup();
    render(<DeleteAccountSection user={createAuthUser()} />);

    await user.click(screen.getByRole("button", { name: "Delete account" }));
    await user.type(screen.getByLabelText(/to confirm/), "buyer@example.com");
    await user.type(screen.getByLabelText("Password"), "secret-password");
    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    expect(hook.deleteAccount).toHaveBeenCalledWith({
      confirmEmail: "buyer@example.com",
      password: "secret-password",
    });
  });

  it.each(["TEACHER", "ADMIN"] as const)(
    "should not offer deletion to a %s account",
    (role) => {
      render(<DeleteAccountSection user={createAuthUser({ role })} />);

      expect(screen.queryByRole("button", { name: "Delete account" })).toBe(
        null,
      );
      expect(screen.getByText(/can't be deleted here/)).toBeTruthy();
    },
  );

  it.each([
    [new ApiError(403, "Password is incorrect"), "Password is incorrect"],
    [
      new ApiError(429, "ThrottlerException: Too Many Requests"),
      "Too many attempts. Please wait a few minutes and try again.",
    ],
    [new Error("network"), "Something went wrong. Please try again."],
  ])("should show a readable message for %s", async (error, message) => {
    hook.deleteError = error;
    const user = userEvent.setup();
    render(<DeleteAccountSection user={createAuthUser()} />);

    await user.click(screen.getByRole("button", { name: "Delete account" }));

    expect(screen.getByText(message)).toBeTruthy();
  });

  it("should clear the last error when the dialog closes", async () => {
    const user = userEvent.setup();
    render(<DeleteAccountSection user={createAuthUser()} />);

    await user.click(screen.getByRole("button", { name: "Delete account" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(hook.resetDeleteError).toHaveBeenCalledOnce();
  });
});
