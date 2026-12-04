import { get, post } from "@/shared/api/client";
import type {
  ICheckoutPayload,
  ICheckoutResponse,
  IDownloadUrlResponse,
  IVerifiedCheckoutSession,
} from "@/features/checkout/types/order.types";

export function createCheckoutSession(
  payload: ICheckoutPayload,
): Promise<ICheckoutResponse> {
  return post<ICheckoutResponse, ICheckoutPayload>("/orders/checkout", payload);
}

export function fetchCheckoutSession(
  sessionId: string,
): Promise<IVerifiedCheckoutSession> {
  return get<IVerifiedCheckoutSession>(`/orders/session/${sessionId}`);
}

export function fetchDownloadUrl(
  worksheetId: string,
): Promise<IDownloadUrlResponse> {
  return get<IDownloadUrlResponse>(`/worksheets/${worksheetId}/download`);
}
