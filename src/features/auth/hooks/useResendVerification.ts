"use client";

import { useMutation } from "@tanstack/react-query";
import { resendVerification } from "@/features/auth/api/auth";

export function useResendVerification() {
  const mutation = useMutation({ mutationFn: resendVerification });

  return {
    resendVerification: () => mutation.mutate(),
    isResending: mutation.isPending,
    isResent: mutation.isSuccess,
    resendError: mutation.error,
  };
}
