"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MailWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusCard } from "@/shared/components/StatusCard";
import { useResetPassword } from "@/features/auth/hooks/useResetPassword";
import { authErrorMessage } from "@/features/auth/lib/authErrorMessage";
import { PASSWORD_MIN_LENGTH } from "@/features/auth/constants/password";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(
        PASSWORD_MIN_LENGTH,
        `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
      ),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export const ResetPasswordForm = () => {
  const token = useSearchParams().get("token");
  const { resetPassword, isResetting, resetError } = useResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  if (!token) {
    return (
      <StatusCard
        icon={<MailWarning className="size-12 text-destructive" />}
        title="This link is incomplete"
        description="Open the link from your email again, or ask for a new one."
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={<Link href="/forgot-password">Request a new link</Link>}
        />
      </StatusCard>
    );
  }

  const onSubmit = ({ password }: ResetPasswordFormValues) => {
    resetPassword({ token, password });
  };

  // A 400 is an invalid or expired link; the API's message says so.
  const errorMessage = authErrorMessage(resetError);

  return (
    <div className="max-w-sm mx-auto my-16 bg-card text-card-foreground p-8 border border-border rounded-xl shadow-sm">
      <h1 className="text-2xl font-bold text-center">Choose a new password</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 flex flex-col gap-4"
        noValidate
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium">
            New password
          </label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            className="h-9"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="confirmPassword" className="text-sm font-medium">
            Confirm new password
          </label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            className="h-9"
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-destructive">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
        {errorMessage && (
          <p className="text-sm text-destructive">{errorMessage}</p>
        )}
        <Button type="submit" disabled={isResetting} className="mt-2">
          {isResetting ? "Saving..." : "Change password"}
        </Button>
      </form>
      <p className="text-sm text-muted-foreground text-center mt-6">
        Link expired?{" "}
        <Link href="/forgot-password" className="text-primary hover:underline">
          Request a new one
        </Link>
      </p>
    </div>
  );
};
