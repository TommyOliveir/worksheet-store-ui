"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { loginWithGoogle } from "@/features/auth/api/auth";

// Named apart from @react-oauth/google's own `useGoogleLogin`.
export function useGoogleSignIn() {
  const { setSession } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: (session) => {
      // As in useLogin: nothing cached for a previous user may leak through.
      queryClient.clear();
      setSession(session);
    },
  });

  return {
    signInWithGoogle: mutation.mutate,
    isSigningIn: mutation.isPending,
    signInError: mutation.error,
  };
}
