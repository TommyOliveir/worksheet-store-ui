"use client";

import { useMutation } from "@tanstack/react-query";
import { requestPasswordReset } from "@/features/auth/api/auth";

export function useRequestPasswordReset() {
  const mutation = useMutation({ mutationFn: requestPasswordReset });

  return {
    requestPasswordReset: mutation.mutate,
    isRequesting: mutation.isPending,
    isRequested: mutation.isSuccess,
    requestError: mutation.error,
  };
}
