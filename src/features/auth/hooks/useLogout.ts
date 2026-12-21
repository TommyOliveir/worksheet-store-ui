"use client";

import { useMutation } from "@tanstack/react-query";
import { logout } from "@/features/auth/api/auth";
import { useClearLocalSession } from "@/features/auth/hooks/useClearLocalSession";

export function useLogout() {
  const clearLocalSession = useClearLocalSession();

  const mutation = useMutation({
    mutationFn: logout,
    // onSettled, not onSuccess. The server revoking the session is what ends
    // it, but if that request never lands we still clear this browser rather
    // than strand someone in a signed-in UI they can't sign out of.
    onSettled: () => clearLocalSession(),
  });

  return {
    logout: mutation.mutate,
    isLoggingOut: mutation.isPending,
  };
}
