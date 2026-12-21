"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/context/AuthContext";
import { registerSchool } from "../api/schools";

// Signs up a new account together with its school, then signs it in.
export function useRegisterSchool() {
  const { setSession } = useAuth();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: registerSchool,
    // As in useRegister: nothing cached for the previous visitor carries over.
    onSuccess: (session) => {
      queryClient.clear();
      setSession(session);
    },
  });

  return {
    registerSchool: mutation.mutate,
    isRegisteringSchool: mutation.isPending,
    hasRegisteredSchool: mutation.isSuccess,
    registerSchoolError: mutation.error,
  };
}
