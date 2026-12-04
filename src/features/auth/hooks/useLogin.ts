"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { login } from "@/features/auth/api/auth";

export function useLogin() {
  const { setSession } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (session) => {
      // Clear before storing the new session: anything cached under the
      // previous user must not be served to this one.
      queryClient.clear();
      setSession(session);
    },
  });

  return {
    login: mutation.mutate,
    loginAsync: mutation.mutateAsync,
    isLoggingIn: mutation.isPending,
    loginError: mutation.error,
    ...mutation,
  };
}
