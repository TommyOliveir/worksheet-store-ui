"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/context/AuthContext";
import { resetPassword } from "@/features/auth/api/auth";
import { useClearLocalSession } from "@/features/auth/hooks/useClearLocalSession";

// The login page reads `reset` to confirm the change.
const AFTER_RESET_PATH = "/login?reset=1";

export function useResetPassword() {
  const { isAuthenticated } = useAuth();
  const clearLocalSession = useClearLocalSession();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: resetPassword,
    // The reset ended every session, so a user signed in here is signed out
    // locally too; a signed-out visitor just goes to the login page.
    onSuccess: () => {
      if (isAuthenticated) {
        clearLocalSession(AFTER_RESET_PATH);
      } else {
        router.replace(AFTER_RESET_PATH);
      }
    },
  });

  return {
    resetPassword: mutation.mutate,
    isResetting: mutation.isPending,
    resetError: mutation.error,
  };
}
