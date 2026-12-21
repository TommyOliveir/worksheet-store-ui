import { del, get, post } from "@/shared/api/client";
import type { ISession } from "@/features/account/types/account.types";

export function fetchSessions(): Promise<ISession[]> {
  return get<ISession[]>("/auth/sessions");
}

export function revokeSession(sessionId: string): Promise<void> {
  return del<void>(`/auth/sessions/${encodeURIComponent(sessionId)}`);
}

// Every session except this browser's.
export function revokeOtherSessions(): Promise<void> {
  return del<void>("/auth/sessions");
}

// Every session, this browser's included. A 401 means this session is already
// gone, which the caller treats as done rather than as a lost session.
export function logoutAll(): Promise<void> {
  return post<void, undefined>("/auth/logout-all", undefined, {
    skipAuthRedirect: true,
  });
}
