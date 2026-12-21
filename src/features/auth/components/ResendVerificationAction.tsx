"use client";

import { Button } from "@/components/ui/button";
import { useResendVerification } from "@/features/auth/hooks/useResendVerification";
import { emailErrorMessage } from "@/features/auth/lib/authErrorMessage";

// Smart component: "resend the verification email" with its sent and failed
// states, for the banner and the verify-email page.
export const ResendVerificationAction = () => {
  const { resendVerification, isResending, isResent, resendError } =
    useResendVerification();
  const errorMessage = emailErrorMessage(resendError);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="outline"
        size="sm"
        onClick={resendVerification}
        disabled={isResending}
      >
        {isResending ? "Sending..." : "Resend email"}
      </Button>
      {isResent && (
        <span className="text-sm text-muted-foreground">
          Sent! Check your inbox.
        </span>
      )}
      {errorMessage && (
        <span className="text-sm text-destructive">{errorMessage}</span>
      )}
    </div>
  );
};
