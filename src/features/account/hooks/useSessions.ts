"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchSessions } from "@/features/account/api/account";
import { accountKeys } from "@/features/account/queries/accountQueries";

export function useSessions(userId: string | undefined) {
  return useQuery({
    queryKey: accountKeys.sessionsFor(userId),
    queryFn: fetchSessions,
    enabled: Boolean(userId),
  });
}
