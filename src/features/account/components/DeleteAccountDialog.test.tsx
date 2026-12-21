import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeleteAccountDialog } from "./DeleteAccountDialog";

const EMAIL = "Buyer@Example.com";

function renderDialog(
  overrides: Partial<Parameters<typeof DeleteAccountDialog>[0]> = {},
) {
  const props = {
    open: true,
    onClose: vi.fn(),
    email: EMAIL,
    isDeleting: false,
    errorMessage: null,
    onConfirm: vi.fn(),
    ...overrides,
  };
  render(<DeleteAccountDialog {...props} />);
  return { ...props, user: userEvent.setup() };
}

describe("DeleteAccountDialog", () => {
  it("should not submit when the typed email doesn't match the account", async () => {
    const { user, onConfirm } = renderDialog();

    await user.type(screen.getByLabelText(/to confirm/), "other@example.com");
    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    expect(
      await screen.findByText("Type the email of this account"),
    ).toBeTruthy();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("should submit the email in any case with the password", async () => {
    const { user, onConfirm } = renderDialog();

    await user.type(screen.getByLabelText(/to confirm/), "buyer@example.com");
    await user.type(screen.getByLabelText("Password"), "secret-password");
    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    expect(onConfirm).toHaveBeenCalledWith({
      confirmEmail: "buyer@example.com",
      password: "secret-password",
    });
  });

  it("should leave the password out when it is empty (Google-only accounts)", async () => {
    const { user, onConfirm } = renderDialog();

    await user.type(screen.getByLabelText(/to confirm/), EMAIL);
    await user.click(screen.getByRole("button", { name: "Delete my account" }));

    expect(onConfirm).toHaveBeenCalledWith({
      confirmEmail: EMAIL,
      password: undefined,
    });
  });

  it("should show the error from a failed request", () => {
    renderDialog({ errorMessage: "Password is incorrect" });

    expect(screen.getByText("Password is incorrect")).toBeTruthy();
  });

  it("should disable both actions while the request runs", () => {
    renderDialog({ isDeleting: true });

    const submit = screen.getByRole("button", { name: "Deleting..." });
    const cancel = screen.getByRole("button", { name: "Cancel" });
    expect((submit as HTMLButtonElement).disabled).toBe(true);
    expect((cancel as HTMLButtonElement).disabled).toBe(true);
  });

  it("should close on Cancel", async () => {
    const { user, onClose } = renderDialog();

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("should close on Escape when no request runs", async () => {
    const { user, onClose } = renderDialog();

    await user.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledOnce();
  });

  it("should not close on Escape while the request runs", async () => {
    const { user, onClose } = renderDialog({ isDeleting: true });

    await user.keyboard("{Escape}");

    expect(onClose).not.toHaveBeenCalled();
  });
});
