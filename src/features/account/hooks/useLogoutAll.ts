"use client";

import { useMutation } from "@tanstack/react-query";
import { ApiError } from "@/shared/api/client";
import { logoutAll } from "@/features/account/api/account";
import { useClearLocalSession } from "@/features/auth/hooks/useClearLocalSession";

export function useLogoutAll() {
  const clearLocalSession = useClearLocalSession();

  const mutation = useMutation({
    mutationFn: logoutAll,
    // Unlike a single logout, a failure is not cleared away locally: the
    // other devices would still be signed in, and the user has to know.
    onSuccess: () => clearLocalSession(),
    onError: (error) => {
      // This session was already gone, so there is nothing left to sign out
      // from this browser.
      if (error instanceof ApiError && error.status === 401) {
        clearLocalSession();
      }
    },
  });

  return {
    logoutAll: mutation.mutate,
    isLoggingOutAll: mutation.isPending,
    logoutAllError: mutation.error,
  };
}
