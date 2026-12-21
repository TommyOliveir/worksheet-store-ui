import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SignupTypeSwitch } from "./SignupTypeSwitch";

describe("SignupTypeSwitch", () => {
  it("should link to both sign-up forms", () => {
    render(<SignupTypeSwitch current="individual" />);

    expect(
      screen.getByRole("link", { name: "Individual" }).getAttribute("href"),
    ).toBe("/register");
    expect(
      screen.getByRole("link", { name: "School" }).getAttribute("href"),
    ).toBe("/schools/register");
  });

  it.each([
    ["individual", "Individual", "School"],
    ["school", "School", "Individual"],
  ] as const)(
    "should mark the %s form as the current page",
    (current, currentLabel, otherLabel) => {
      render(<SignupTypeSwitch current={current} />);

      expect(
        screen
          .getByRole("link", { name: currentLabel })
          .getAttribute("aria-current"),
      ).toBe("page");
      expect(
        screen
          .getByRole("link", { name: otherLabel })
          .hasAttribute("aria-current"),
      ).toBe(false);
    },
  );
});
