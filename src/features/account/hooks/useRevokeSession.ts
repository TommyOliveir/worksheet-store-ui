"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "@/shared/api/client";
import { revokeSession } from "@/features/account/api/account";
import { accountKeys } from "@/features/account/queries/accountQueries";

// A 404 means the session already ended (it expired, or another tab revoked
// it), which is what the user asked for.
async function revokeIfStillActive(sessionId: string) {
  try {
    await revokeSession(sessionId);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 404) {
      throw error;
    }
  }
}

export function useRevokeSession() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: revokeIfStillActive,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: accountKeys.sessions() }),
  });

  return {
    revokeSession: mutation.mutate,
    revokingSessionId: mutation.isPending ? mutation.variables : undefined,
    revokeError: mutation.error,
  };
}
