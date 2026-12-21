"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, MailWarning, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/shared/api/client";
import { StatusCard } from "@/shared/components/StatusCard";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useVerifyEmail } from "@/features/auth/hooks/useVerifyEmail";
import { ResendVerificationAction } from "@/features/auth/components/ResendVerificationAction";

type VerifyEmailStatus =
  "missingToken" | "verifying" | "verified" | "invalid" | "failed";

const STATUS_CARDS: Record<
  VerifyEmailStatus,
  { icon: ReactNode; title: string; description: string }
> = {
  missingToken: {
    icon: <MailWarning className="size-12 text-destructive" />,
    title: "This link is incomplete",
    description:
      "Open the link from your email again, or copy the whole address into your browser.",
  },
  verifying: {
    icon: <Loader2 className="size-12 text-primary animate-spin" />,
    title: "Confirming your email...",
    description: "Just a moment.",
  },
  verified: {
    icon: <CheckCircle2 className="size-12 text-green-600" />,
    title: "Email confirmed",
    description: "Thanks! You can now buy worksheets.",
  },
  invalid: {
    icon: <XCircle className="size-12 text-destructive" />,
    title: "This link has expired",
    description:
      "Confirmation links work once and for 24 hours. Ask for a new one and use the latest email.",
  },
  failed: {
    icon: <XCircle className="size-12 text-destructive" />,
    title: "Couldn't confirm your email",
    description: "Something went wrong. Please try again.",
  },
};

function statusOf(
  token: string | null,
  isVerified: boolean,
  error: Error | null,
  isUserVerified: boolean,
): VerifyEmailStatus {
  if (!token) {
    return "missingToken";
  }
  // A used link opened again (a second click) fails, but there is nothing
  // left to do when the signed-in account is confirmed already.
  if (isVerified || isUserVerified) {
    return "verified";
  }
  if (error instanceof ApiError && error.status === 400) {
    return "invalid";
  }
  return error ? "failed" : "verifying";
}

export const VerifyEmailContent = () => {
  const token = useSearchParams().get("token");
  const { user } = useAuth();
  const { verifyEmail, isVerified, isVerifying, verifyError } =
    useVerifyEmail();

  // A token works once, and development's StrictMode runs effects twice; the
  // second request would fail and replace the success with an error.
  const startedRef = useRef(false);

  useEffect(() => {
    if (!token || startedRef.current) {
      return;
    }
    startedRef.current = true;
    verifyEmail({ token });
  }, [token, verifyEmail]);

  const status = statusOf(
    token,
    isVerified,
    verifyError,
    Boolean(user?.emailVerifiedAt),
  );
  const { icon, title, description } = STATUS_CARDS[status];

  const ACTIONS: Record<VerifyEmailStatus, () => ReactNode> = {
    missingToken: () => null,
    verifying: () => null,
    verified: () => (
      <Button
        className="mt-6"
        nativeButton={false}
        render={<Link href="/worksheets">Browse worksheets</Link>}
      />
    ),
    invalid: () =>
      user ? (
        <div className="mt-6 flex justify-center">
          <ResendVerificationAction />
        </div>
      ) : (
        <Button
          className="mt-6"
          nativeButton={false}
          render={<Link href="/login">Log in to get a new link</Link>}
        />
      ),
    failed: () =>
      token && (
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => verifyEmail({ token })}
          disabled={isVerifying}
        >
          {isVerifying ? "Retrying..." : "Try again"}
        </Button>
      ),
  };

  return (
    <StatusCard icon={icon} title={title} description={description}>
      {ACTIONS[status]()}
    </StatusCard>
  );
};
