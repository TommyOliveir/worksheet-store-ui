import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ApiError } from "@/shared/api/client";
import { createAuthUser } from "@/shared/test-fixtures/userFixtures";
import type { IAuthUser } from "@/shared/types/user";
import { SchoolRegisterForm } from "./SchoolRegisterForm";
import {
  createMySchool,
  createSchoolPlans,
} from "../test-fixtures/schoolFixtures";
import type { IMySchool } from "../types/school.types";

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  auth: {
    user: null as IAuthUser | null,
    isAuthenticated: false,
    isHydrated: true,
  },
  mySchool: undefined as IMySchool | null | undefined,
  register: {
    registerSchool: vi.fn(),
    isRegisteringSchool: false,
    hasRegisteredSchool: false,
    registerSchoolError: null as unknown,
  },
  google: {
    signUpWithGoogle: vi.fn(),
    isSigningUpWithGoogle: false,
    hasSignedUpWithGoogle: false,
    googleSignUpError: null as unknown,
  },
  create: {
    createSchool: vi.fn(),
    isCreatingSchool: false,
    hasCreatedSchool: false,
    createSchoolError: null as unknown,
  },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.push }),
}));
vi.mock("@/features/auth/context/AuthContext", () => ({
  useAuth: () => mocks.auth,
}));
vi.mock("../hooks/useMySchool", () => ({
  useMySchool: () => ({ data: mocks.mySchool }),
}));
vi.mock("../hooks/useRegisterSchool", () => ({
  useRegisterSchool: () => mocks.register,
}));
vi.mock("../hooks/useCreateSchool", () => ({
  useCreateSchool: () => mocks.create,
}));
vi.mock("../hooks/useGoogleSchoolSignUp", () => ({
  useGoogleSchoolSignUp: () => mocks.google,
}));

interface IMockGoogleButtonProps {
  onCredential: (credential: string) => void;
}

// Stands in for Google's popup: clicking it hands over a credential.
vi.mock("@/shared/components/GoogleCredentialButton", () => ({
  GoogleCredentialButton: ({ onCredential }: IMockGoogleButtonProps) => (
    <button type="button" onClick={() => onCredential("google-credential")}>
      Sign up with Google
    </button>
  ),
}));

function renderForm() {
  render(
    <SchoolRegisterForm plans={createSchoolPlans()} initialPlan="STANDARD" />,
  );
  return userEvent.setup();
}

function signIn() {
  mocks.auth.user = createAuthUser();
  mocks.auth.isAuthenticated = true;
}

describe("SchoolRegisterForm", () => {
  beforeEach(() => {
    mocks.push.mockReset();
    mocks.auth.user = null;
    mocks.auth.isAuthenticated = false;
    mocks.auth.isHydrated = true;
    mocks.mySchool = undefined;
    mocks.register.registerSchool.mockReset();
    mocks.register.isRegisteringSchool = false;
    mocks.register.hasRegisteredSchool = false;
    mocks.register.registerSchoolError = null;
    mocks.google.signUpWithGoogle.mockReset();
    mocks.google.isSigningUpWithGoogle = false;
    mocks.google.hasSignedUpWithGoogle = false;
    mocks.google.googleSignUpError = null;
    mocks.create.createSchool.mockReset();
    mocks.create.isCreatingSchool = false;
    mocks.create.hasCreatedSchool = false;
    mocks.create.createSchoolError = null;
  });

  it("should preselect the plan from the link", () => {
    renderForm();

    expect(
      screen.getByRole<HTMLInputElement>("radio", { name: /Standard/ }).checked,
    ).toBe(true);
  });

  it("should sign up a new account with its school when signed out", async () => {
    const user = renderForm();

    await user.click(screen.getByRole("radio", { name: /Large/ }));
    await user.type(screen.getByLabelText("School name"), "  Hillside  ");
    await user.type(screen.getByLabelText("Full name"), "Head Teacher");
    await user.type(screen.getByLabelText("Email"), "head@school.example");
    await user.type(screen.getByLabelText("Password"), "secret-password");
    await user.click(screen.getByRole("button", { name: "Start free trial" }));

    expect(mocks.register.registerSchool).toHaveBeenCalledWith(
      {
        fullName: "Head Teacher",
        email: "head@school.example",
        password: "secret-password",
        school: { plan: "LARGE", name: "Hillside", country: undefined },
      },
      { onSuccess: expect.any(Function) },
    );
    expect(mocks.create.createSchool).not.toHaveBeenCalled();
  });

  it("should open the school dashboard once the school is registered", async () => {
    mocks.register.registerSchool.mockImplementation(
      (_payload, { onSuccess }: { onSuccess: () => void }) => onSuccess(),
    );
    const user = renderForm();

    await user.type(screen.getByLabelText("School name"), "Hillside");
    await user.type(screen.getByLabelText("Full name"), "Head Teacher");
    await user.type(screen.getByLabelText("Email"), "head@school.example");
    await user.type(screen.getByLabelText("Password"), "secret-password");
    await user.click(screen.getByRole("button", { name: "Start free trial" }));

    expect(mocks.push).toHaveBeenCalledWith("/schools/dashboard");
  });

  it("should sign up with Google using only the school fields", async () => {
    const user = renderForm();

    await user.click(screen.getByRole("radio", { name: /Small/ }));
    await user.type(screen.getByLabelText("School name"), " Hillside ");
    await user.click(
      screen.getByRole("button", { name: "Sign up with Google" }),
    );

    await vi.waitFor(() =>
      expect(mocks.google.signUpWithGoogle).toHaveBeenCalledWith(
        {
          credential: "google-credential",
          school: { plan: "SMALL", name: "Hillside", country: undefined },
        },
        { onSuccess: expect.any(Function) },
      ),
    );
    expect(screen.queryByText("Enter a valid email")).toBe(null);
    expect(mocks.register.registerSchool).not.toHaveBeenCalled();
  });

  it("should not sign up with Google until the school is filled in", async () => {
    const user = renderForm();

    await user.click(
      screen.getByRole("button", { name: "Sign up with Google" }),
    );

    expect(await screen.findByText("School name is required")).toBeTruthy();
    expect(screen.queryByText("Enter a valid email")).toBe(null);
    expect(mocks.google.signUpWithGoogle).not.toHaveBeenCalled();
  });

  it("should open the dashboard after a Google sign-up", async () => {
    mocks.google.signUpWithGoogle.mockImplementation(
      (_payload, { onSuccess }: { onSuccess: () => void }) => onSuccess(),
    );
    const user = renderForm();

    await user.type(screen.getByLabelText("School name"), "Hillside");
    await user.click(
      screen.getByRole("button", { name: "Sign up with Google" }),
    );

    await vi.waitFor(() =>
      expect(mocks.push).toHaveBeenCalledWith("/schools/dashboard"),
    );
  });

  it("should show the validation messages and send nothing", async () => {
    const user = renderForm();

    await user.click(screen.getByRole("button", { name: "Start free trial" }));

    expect(await screen.findByText("School name is required")).toBeTruthy();
    expect(screen.getByText("Name is required")).toBeTruthy();
    expect(screen.getByText("Enter a valid email")).toBeTruthy();
    expect(mocks.register.registerSchool).not.toHaveBeenCalled();
  });

  it("should only ask a signed-in user for the school", async () => {
    signIn();
    const user = renderForm();

    expect(screen.queryByLabelText("Password")).toBe(null);
    expect(screen.queryByRole("button", { name: "Sign up with Google" })).toBe(
      null,
    );
    await user.type(screen.getByLabelText("School name"), "Hillside");
    await user.type(screen.getByLabelText("Country (optional)"), "Ireland");
    await user.click(screen.getByRole("button", { name: "Start free trial" }));

    expect(mocks.create.createSchool).toHaveBeenCalledWith(
      { plan: "STANDARD", name: "Hillside", country: "Ireland" },
      { onSuccess: expect.any(Function) },
    );
    expect(mocks.register.registerSchool).not.toHaveBeenCalled();
  });

  it("should point a user who already has a school to its dashboard", () => {
    signIn();
    mocks.mySchool = createMySchool();
    renderForm();

    expect(screen.getByText("You already have a school")).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "Go to your school" })
        .getAttribute("href"),
    ).toBe("/schools/dashboard");
  });

  it("should offer the switch to an individual sign-up when signed out", () => {
    renderForm();

    expect(
      screen.getByRole("link", { name: "Individual" }).getAttribute("href"),
    ).toBe("/register");
  });

  it("should not offer the account-type switch to a signed-in user", () => {
    signIn();
    renderForm();

    expect(screen.queryByRole("navigation", { name: "Account type" })).toBe(
      null,
    );
  });

  it("should send a signed-out visitor to log in and back to the same plan", () => {
    renderForm();

    expect(
      screen.getByRole("link", { name: "Log in" }).getAttribute("href"),
    ).toBe(
      `/login?redirect=${encodeURIComponent("/schools/register?plan=STANDARD")}`,
    );
  });

  it.each([
    [
      new ApiError(409, "User with this email already exists"),
      "User with this email already exists",
    ],
    [
      new ApiError(429, "ThrottlerException: Too Many Requests"),
      "Too many attempts. Please wait a few minutes and try again.",
    ],
    [new Error("network"), "Something went wrong. Please try again."],
  ])("should show the failure %#", (error, message) => {
    mocks.register.registerSchoolError = error;
    renderForm();

    expect(screen.getByText(message)).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "Start free trial" })
        .hasAttribute("disabled"),
    ).toBe(false);
  });

  it("should disable the button while the school is being registered", () => {
    signIn();
    mocks.create.isCreatingSchool = true;
    renderForm();

    expect(
      screen
        .getByRole("button", { name: "Registering school..." })
        .hasAttribute("disabled"),
    ).toBe(true);
  });
});
