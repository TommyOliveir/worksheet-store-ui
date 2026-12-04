"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchCheckoutSession } from "@/features/checkout/api/checkout";
import { checkoutKeys } from "@/features/checkout/queries/checkoutQueries";

export function useVerifyCheckoutSession(sessionId: string | null) {
  return useQuery({
    queryKey: checkoutKeys.session(sessionId as string),
    queryFn: () => fetchCheckoutSession(sessionId as string),
    enabled: Boolean(sessionId),
    retry: 1,
    refetchInterval: (query) =>
      query.state.data?.status === "pending" ? 3000 : false,
  });
}
