import { get } from "@/shared/api/client";
import type { IPurchaseOrder } from "@/features/orders/types/order.types";

export function fetchMyOrders(): Promise<IPurchaseOrder[]> {
  return get<IPurchaseOrder[]>("/orders");
}
