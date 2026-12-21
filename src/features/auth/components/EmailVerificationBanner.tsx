"use client";

import { useAuth } from "@/features/auth/context/AuthContext";
import { ResendVerificationAction } from "@/features/auth/components/ResendVerificationAction";

// Shown on every storefront page while the signed-in user's email is
// unconfirmed, since checkout is blocked until it is.
export const EmailVerificationBanner = () => {
  const { user } = useAuth();

  if (!user || user.emailVerifiedAt) {
    return null;
  }

  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-950">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-2 text-sm">
        <p>
          Confirm your email address to buy worksheets. We sent a link to{" "}
          <strong className="font-semibold">{user.email}</strong>.
        </p>
        <ResendVerificationAction />
      </div>
    </div>
  );
};
