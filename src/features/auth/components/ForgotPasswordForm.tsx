"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRequestPasswordReset } from "@/features/auth/hooks/useRequestPasswordReset";
import { emailErrorMessage } from "@/features/auth/lib/authErrorMessage";

const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const ForgotPasswordForm = () => {
  const { requestPasswordReset, isRequesting, isRequested, requestError } =
    useRequestPasswordReset();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const errorMessage = emailErrorMessage(requestError);

  return (
    <div className="max-w-sm mx-auto my-16 bg-card text-card-foreground p-8 border border-border rounded-xl shadow-sm">
      <h1 className="text-2xl font-bold text-center">Reset your password</h1>
      {isRequested ? (
        // The API answers the same for unknown emails, so this can't say
        // more than "if".
        <p className="mt-6 text-sm text-muted-foreground">
          If an account exists for{" "}
          <strong className="text-foreground">{getValues("email")}</strong>,
          we&apos;ve sent it a link to choose a new password. The link works for
          30 minutes.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit((values) => requestPasswordReset(values))}
          className="mt-6 flex flex-col gap-4"
          noValidate
        >
          <p className="text-sm text-muted-foreground">
            Enter the email you signed up with and we&apos;ll send you a link to
            choose a new password.
          </p>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              className="h-9"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
          {errorMessage && (
            <p className="text-sm text-destructive">{errorMessage}</p>
          )}
          <Button type="submit" disabled={isRequesting} className="mt-2">
            {isRequesting ? "Sending..." : "Send reset link"}
          </Button>
        </form>
      )}
      <p className="text-sm text-muted-foreground text-center mt-6">
        Remembered it?{" "}
        <Link href="/login" className="text-primary hover:underline">
          Back to log in
        </Link>
      </p>
    </div>
  );
};
