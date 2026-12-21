import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AccountDeletedNotice } from "./AccountDeletedNotice";

describe("AccountDeletedNotice", () => {
  it("should confirm the deletion and dismiss to the bare homepage", () => {
    render(<AccountDeletedNotice />);

    expect(screen.getByRole("status").textContent).toContain(
      "Your account has been deleted",
    );
    expect(
      screen.getByRole("link", { name: "Dismiss" }).getAttribute("href"),
    ).toBe("/");
  });
});
