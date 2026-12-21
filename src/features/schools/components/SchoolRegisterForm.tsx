"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { School } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/context/AuthContext";
import { authErrorMessage } from "@/features/auth/lib/authErrorMessage";
import { registerSchema } from "@/features/auth/lib/registerSchema";
import { StatusCard } from "@/shared/components/StatusCard";
import { AuthDivider } from "@/shared/components/AuthDivider";
import { GoogleCredentialButton } from "@/shared/components/GoogleCredentialButton";
import { SignupTypeSwitch } from "@/shared/components/SignupTypeSwitch";
import { PlanPicker } from "./PlanPicker";
import { useCreateSchool } from "../hooks/useCreateSchool";
import { useGoogleSchoolSignUp } from "../hooks/useGoogleSchoolSignUp";
import { useMySchool } from "../hooks/useMySchool";
import { useRegisterSchool } from "../hooks/useRegisterSchool";
import {
  SCHOOL_COUNTRY_MAX_LENGTH,
  SCHOOL_NAME_MAX_LENGTH,
  SELF_SERVE_PLANS,
} from "../constants/schools";
import type {
  ICreateSchoolPayload,
  ISchoolPlan,
  SelfServePlan,
} from "../types/school.types";

const DASHBOARD_PATH = "/schools/dashboard";

const schoolRegisterSchema = z.object({
  plan: z.enum(SELF_SERVE_PLANS),
  name: z
    .string()
    .trim()
    .min(1, "School name is required")
    .max(
      SCHOOL_NAME_MAX_LENGTH,
      `School name must be at most ${SCHOOL_NAME_MAX_LENGTH} characters`,
    ),
  country: z
    .string()
    .trim()
    .max(
      SCHOOL_COUNTRY_MAX_LENGTH,
      `Country must be at most ${SCHOOL_COUNTRY_MAX_LENGTH} characters`,
    ),
  // The account fields are only rendered, and so only present, for a
  // visitor who is signed out.
  account: registerSchema.optional(),
});

type SchoolRegisterFormValues = z.infer<typeof schoolRegisterSchema>;

// What the Google sign-up validates: it takes the account from Google, so
// the email and password fields don't apply.
const SCHOOL_FIELDS = ["plan", "name", "country"] as const;

// Trimmed here too, because the Google path reads the raw form values rather
// than the schema's output.
function toSchoolPayload({
  plan,
  name,
  country,
}: Pick<
  SchoolRegisterFormValues,
  "plan" | "name" | "country"
>): ICreateSchoolPayload {
  return { plan, name: name.trim(), country: country.trim() || undefined };
}

interface ISchoolRegisterFormProps {
  plans: ISchoolPlan[];
  initialPlan: SelfServePlan;
}

// Smart component: signed out it creates the account and the school
// together; signed in it adds a school to the current account.
export const SchoolRegisterForm = ({
  plans,
  initialPlan,
}: ISchoolRegisterFormProps) => {
  const router = useRouter();
  const { user, isAuthenticated, isHydrated } = useAuth();
  const { data: mySchool } = useMySchool(user?.id);
  const {
    registerSchool,
    isRegisteringSchool,
    hasRegisteredSchool,
    registerSchoolError,
  } = useRegisterSchool();
  const {
    createSchool,
    isCreatingSchool,
    hasCreatedSchool,
    createSchoolError,
  } = useCreateSchool();
  const {
    signUpWithGoogle,
    isSigningUpWithGoogle,
    hasSignedUpWithGoogle,
    googleSignUpError,
  } = useGoogleSchoolSignUp();
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    control,
    formState: { errors },
  } = useForm<SchoolRegisterFormValues>({
    resolver: zodResolver(schoolRegisterSchema),
    defaultValues: { plan: initialPlan, name: "", country: "" },
  });
  const selectedPlan = useWatch({ control, name: "plan" });

  // Until the session is known, the account fields could appear and vanish.
  if (!isHydrated) {
    return null;
  }

  // Once this form has created the school, the cache already holds it: keep
  // the form (disabled) until the dashboard opens instead of this card.
  const isDone =
    hasRegisteredSchool || hasCreatedSchool || hasSignedUpWithGoogle;
  if (mySchool && !isDone) {
    return (
      <StatusCard
        icon={<School className="size-12 text-primary" />}
        title="You already have a school"
        description={`Your account belongs to ${mySchool.name}. An account can belong to one school.`}
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={<Link href={DASHBOARD_PATH} />}
        >
          Go to your school
        </Button>
      </StatusCard>
    );
  }

  const goToDashboard = () => {
    router.push(DASHBOARD_PATH);
  };

  const onSubmit = ({ account, ...values }: SchoolRegisterFormValues) => {
    const school = toSchoolPayload(values);

    if (account) {
      registerSchool({ ...account, school }, { onSuccess: goToDashboard });
      return;
    }

    createSchool(school, { onSuccess: goToDashboard });
  };

  // Google has already vouched for the account; only the school needs to be
  // valid. If it isn't, its errors show and the credential is dropped.
  const handleGoogleCredential = async (credential: string) => {
    const isSchoolValid = await trigger(SCHOOL_FIELDS);
    if (!isSchoolValid) {
      return;
    }

    signUpWithGoogle(
      { credential, school: toSchoolPayload(getValues()) },
      { onSuccess: goToDashboard },
    );
  };

  const isSubmitting =
    isRegisteringSchool || isCreatingSchool || isSigningUpWithGoogle || isDone;
  const errorMessage = authErrorMessage(
    registerSchoolError ?? createSchoolError,
  );
  const loginHref = `/login?redirect=${encodeURIComponent(
    `/schools/register?plan=${selectedPlan}`,
  )}`;

  return (
    <div className="mx-auto my-12 max-w-4xl rounded-xl border border-border bg-card p-8 text-card-foreground shadow-sm">
      {/* Signed in, this form adds a school to the current account, so
          there is no individual sign-up to switch to. */}
      {!isAuthenticated && (
        <SignupTypeSwitch current="school" className="mb-6 max-w-xs" />
      )}
      <h1 className="text-2xl font-bold">Register your school</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Start a free trial. No card needed; you can choose how to pay before it
        ends.
      </p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-8"
        noValidate
      >
        <PlanPicker plans={plans} inputProps={register("plan")} />

        <fieldset className="flex flex-col gap-4">
          <legend className="text-sm font-medium">Your school</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-sm font-medium">
                School name
              </label>
              <Input
                id="name"
                type="text"
                autoComplete="organization"
                className="h-9"
                aria-invalid={Boolean(errors.name)}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="country" className="text-sm font-medium">
                Country (optional)
              </label>
              <Input
                id="country"
                type="text"
                autoComplete="country-name"
                className="h-9"
                aria-invalid={Boolean(errors.country)}
                {...register("country")}
              />
              {errors.country && (
                <p className="text-xs text-destructive">
                  {errors.country.message}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        {isAuthenticated && user ? (
          <p className="text-sm text-muted-foreground">
            Signed in as{" "}
            <span className="font-medium text-foreground">{user.email}</span>.
            You will be the admin of this school.
          </p>
        ) : (
          <fieldset className="flex flex-col gap-4">
            <legend className="text-sm font-medium">
              Your account (you will be the school admin)
            </legend>
            <div className="mt-4">
              <GoogleCredentialButton
                mode="signup"
                onCredential={handleGoogleCredential}
                isPending={isSigningUpWithGoogle}
                errorMessage={authErrorMessage(googleSignUpError)}
              />
            </div>
            <AuthDivider label="or with your email" />
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="fullName" className="text-sm font-medium">
                  Full name
                </label>
                <Input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  className="h-9"
                  aria-invalid={Boolean(errors.account?.fullName)}
                  {...register("account.fullName")}
                />
                {errors.account?.fullName && (
                  <p className="text-xs text-destructive">
                    {errors.account.fullName.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="h-9"
                  aria-invalid={Boolean(errors.account?.email)}
                  {...register("account.email")}
                />
                {errors.account?.email && (
                  <p className="text-xs text-destructive">
                    {errors.account.email.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-sm font-medium">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  className="h-9"
                  aria-invalid={Boolean(errors.account?.password)}
                  {...register("account.password")}
                />
                {errors.account?.password && (
                  <p className="text-xs text-destructive">
                    {errors.account.password.message}
                  </p>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href={loginHref} className="text-primary hover:underline">
                Log in
              </Link>{" "}
              and come back to this page.
            </p>
          </fieldset>
        )}

        {errorMessage && (
          <p className="text-sm text-destructive">{errorMessage}</p>
        )}
        <Button type="submit" disabled={isSubmitting} className="self-start">
          {isSubmitting ? "Registering school..." : "Start free trial"}
        </Button>
      </form>
    </div>
  );
};
