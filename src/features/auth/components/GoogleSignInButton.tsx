"use client";

import { useGoogleSignIn } from "@/features/auth/hooks/useGoogleSignIn";
import { authErrorMessage } from "@/features/auth/lib/authErrorMessage";
import { GoogleCredentialButton } from "@/shared/components/GoogleCredentialButton";
import type { GoogleSignInMode } from "@/shared/types/google";

interface IGoogleSignInButtonProps {
  mode: GoogleSignInMode;
  onSignedIn: () => void;
}

// Smart component: exchanges Google's credential for a session.
export const GoogleSignInButton = ({
  mode,
  onSignedIn,
}: IGoogleSignInButtonProps) => {
  const { signInWithGoogle, isSigningIn, signInError } = useGoogleSignIn();

  return (
    <GoogleCredentialButton
      mode={mode}
      onCredential={(credential) =>
        signInWithGoogle({ credential }, { onSuccess: onSignedIn })
      }
      isPending={isSigningIn}
      errorMessage={authErrorMessage(signInError)}
    />
  );
};
