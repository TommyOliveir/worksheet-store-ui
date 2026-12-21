"use client";

import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { fetchMe, verifyEmail } from "@/features/auth/api/auth";

export function useVerifyEmail() {
  const { isAuthenticated, setSession } = useAuth();

  const mutation = useMutation({
    mutationFn: verifyEmail,
    onSuccess: () => {
      // Reloaded rather than patched locally: the link may belong to another
      // account than the one signed in here. Not awaited, so the page shows
      // success at once; if it fails, the banner stays until the next load.
      if (isAuthenticated) {
        fetchMe().then(
          (user) => setSession({ user }),
          () => undefined,
        );
      }
    },
  });

  return {
    verifyEmail: mutation.mutate,
    isVerified: mutation.isSuccess,
    isVerifying: mutation.isPending,
    verifyError: mutation.error,
  };
}
