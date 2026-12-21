import type { IAuthUser } from "@/shared/types/user";

// A signed-in, verified buyer; override what a test needs.
export function createAuthUser(overrides: Partial<IAuthUser> = {}): IAuthUser {
  return {
    id: "user-1",
    email: "buyer@example.com",
    fullName: "A Buyer",
    role: "BUYER",
    emailVerifiedAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}
