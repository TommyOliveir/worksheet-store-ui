import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAuthUser } from "@/shared/test-fixtures/userFixtures";
import type { IAuthUser } from "@/shared/types/user";
import { SchoolDashboardContent } from "./SchoolDashboardContent";
import { createMySchool } from "../test-fixtures/schoolFixtures";
import type { IMySchool } from "../types/school.types";

const mocks = vi.hoisted(() => ({
  auth: {
    user: null as IAuthUser | null,
    isAuthenticated: true,
    isHydrated: true,
  },
  query: {
    data: undefined as IMySchool | null | undefined,
    isPending: false,
    isError: false,
    isRefetching: false,
    refetch: vi.fn(),
  },
}));

vi.mock("@/features/auth/context/AuthContext", () => ({
  useAuth: () => mocks.auth,
}));
vi.mock("../hooks/useMySchool", () => ({
  useMySchool: () => mocks.query,
}));

describe("SchoolDashboardContent", () => {
  beforeEach(() => {
    mocks.auth.user = createAuthUser();
    mocks.auth.isAuthenticated = true;
    mocks.query.data = undefined;
    mocks.query.isPending = false;
    mocks.query.isError = false;
    mocks.query.refetch.mockReset();
  });

  it("should ask a signed-out visitor to log in", () => {
    mocks.auth.user = null;
    mocks.auth.isAuthenticated = false;
    render(<SchoolDashboardContent />);

    expect(screen.getByText("Log in to see your school")).toBeTruthy();
  });

  it("should show the loading state", () => {
    mocks.query.isPending = true;
    render(<SchoolDashboardContent />);

    expect(screen.getByText("Loading your school...")).toBeTruthy();
  });

  it("should offer a retry when the school couldn't load", async () => {
    mocks.query.isError = true;
    render(<SchoolDashboardContent />);

    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Try again" }));

    expect(mocks.query.refetch).toHaveBeenCalledOnce();
  });

  it("should offer to register a school to a user without one", () => {
    mocks.query.data = null;
    render(<SchoolDashboardContent />);

    expect(screen.getByText("You're not part of a school yet")).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "Register your school" })
        .getAttribute("href"),
    ).toBe("/schools/register");
  });

  it("should show the school, its trial and the seats in use", () => {
    mocks.query.data = createMySchool();
    render(<SchoolDashboardContent />);

    expect(
      screen.getByRole("heading", { name: "Hillside Primary" }),
    ).toBeTruthy();
    expect(screen.getByText(/Free trial: 10 days left/)).toBeTruthy();
    expect(
      screen
        .getByRole("progressbar", { name: "Teachers" })
        .getAttribute("aria-valuenow"),
    ).toBe("2");
    expect(screen.getByText("37 / 100")).toBeTruthy();
  });

  it("should say when the trial has ended", () => {
    mocks.query.data = createMySchool({
      trialEndsAt: "2020-01-01T00:00:00.000Z",
    });
    render(<SchoolDashboardContent />);

    expect(screen.getByText(/Free trial ended on/)).toBeTruthy();
  });
});
