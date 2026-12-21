"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { revokeOtherSessions } from "@/features/account/api/account";
import { accountKeys } from "@/features/account/queries/accountQueries";

export function useRevokeOtherSessions() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: revokeOtherSessions,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: accountKeys.sessions() }),
  });

  return {
    revokeOtherSessions: mutation.mutate,
    isRevokingOthers: mutation.isPending,
    revokeOthersError: mutation.error,
  };
}
