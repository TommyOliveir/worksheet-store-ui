"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchMyOrders } from "@/features/orders/api/orders";
import { orderKeys } from "@/features/orders/queries/orderQueries";

export function useMyOrders(userId: string | undefined) {
  return useQuery({
    queryKey: orderKeys.mineFor(userId),
    queryFn: fetchMyOrders,
    enabled: Boolean(userId),
  });
}
