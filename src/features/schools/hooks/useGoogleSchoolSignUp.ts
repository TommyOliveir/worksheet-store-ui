"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { registerSchoolWithGoogle } from "../api/schools";

// Signs in with Google and creates the school in one request, then keeps the
// session like useRegisterSchool.
export function useGoogleSchoolSignUp() {
  const { setSession } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: registerSchoolWithGoogle,
    onSuccess: (session) => {
      queryClient.clear();
      setSession(session);
    },
  });

  return {
    signUpWithGoogle: mutation.mutate,
    isSigningUpWithGoogle: mutation.isPending,
    hasSignedUpWithGoogle: mutation.isSuccess,
    googleSignUpError: mutation.error,
  };
}
