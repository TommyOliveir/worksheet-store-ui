"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { register } from "@/features/auth/api/auth";

export function useRegister() {
  const { setSession } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: (session) => {
      queryClient.clear();
      setSession(session);
    },
  });

  return {
    register: mutation.mutate,
    registerAsync: mutation.mutateAsync,
    isRegistering: mutation.isPending,
    registerError: mutation.error,
    ...mutation,
  };
}
