"use client";

import { useState } from "react";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { GOOGLE_CLIENT_ID } from "@/shared/constants/google";
import type { GoogleSignInMode } from "@/shared/types/google";

const GOOGLE_BUTTON_TEXT: Record<
  GoogleSignInMode,
  "signin_with" | "signup_with"
> = {
  signin: "signin_with",
  signup: "signup_with",
};

const GOOGLE_POPUP_ERROR = "Google sign-in was cancelled or failed.";

interface IGoogleCredentialButtonProps {
  mode: GoogleSignInMode;
  // Receives Google's ID token; what to do with it is the caller's job
  // (sign in, or sign up a school).
  onCredential: (credential: string) => void;
  isPending: boolean;
  // The caller's failure (the API exchange), shown under the button.
  errorMessage: string | null;
}

// Shows Google's own button and reports the popup's outcome. The button is
// Google's iframe, which their branding rules require us to use as-is rather
// than restyling our Button.
export const GoogleCredentialButton = ({
  mode,
  onCredential,
  isPending,
  errorMessage,
}: IGoogleCredentialButtonProps) => {
  const [popupFailed, setPopupFailed] = useState(false);

  // Google's script cannot load without a client ID. In production the button
  // is simply left out; in development say why, so it doesn't vanish silently.
  if (!GOOGLE_CLIENT_ID) {
    return process.env.NODE_ENV === "development" ? (
      <p className="text-center text-xs text-muted-foreground">
        Google sign-in is off: set NEXT_PUBLIC_GOOGLE_CLIENT_ID in .env.local
        and restart the dev server.
      </p>
    ) : null;
  }

  const handleCredential = (credential: string | undefined) => {
    if (!credential) {
      setPopupFailed(true);
      return;
    }
    setPopupFailed(false);
    onCredential(credential);
  };

  const message = popupFailed ? GOOGLE_POPUP_ERROR : errorMessage;

  // The provider loads Google's script, so it lives here rather than in the
  // root layout: only the pages with this button pay for it.
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div className="flex flex-col items-center gap-2" aria-busy={isPending}>
        <GoogleLogin
          onSuccess={({ credential }) => handleCredential(credential)}
          onError={() => setPopupFailed(true)}
          text={GOOGLE_BUTTON_TEXT[mode]}
          shape="rectangular"
          width={320}
        />
        {isPending && (
          <p className="text-sm text-muted-foreground">Signing in...</p>
        )}
        {message && <p className="text-sm text-destructive">{message}</p>}
      </div>
    </GoogleOAuthProvider>
  );
};
