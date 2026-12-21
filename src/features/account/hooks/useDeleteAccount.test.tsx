import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ApiError } from "@/shared/api/client";
import { useDeleteAccount } from "./useDeleteAccount";

const mocks = vi.hoisted(() => ({
  deleteAccount: vi.fn(),
  clearLocalSession: vi.fn(),
}));

vi.mock("@/features/account/api/account", () => ({
  deleteAccount: mocks.deleteAccount,
}));

vi.mock("@/features/auth/hooks/useClearLocalSession", () => ({
  useClearLocalSession: () => mocks.clearLocalSession,
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return Wrapper;
}

const payload = { confirmEmail: "buyer@example.com", password: "secret" };

describe("useDeleteAccount", () => {
  beforeEach(() => {
    mocks.deleteAccount.mockReset();
    mocks.clearLocalSession.mockReset();
  });

  it("should sign out locally and confirm on the homepage after a deletion", async () => {
    mocks.deleteAccount.mockResolvedValue(null);
    const { result } = renderHook(() => useDeleteAccount(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.deleteAccount(payload));

    await waitFor(() =>
      expect(mocks.clearLocalSession).toHaveBeenCalledWith(
        "/?accountDeleted=1",
      ),
    );
    expect(mocks.deleteAccount.mock.calls[0][0]).toEqual(payload);
  });

  it("should keep the session and expose the error when the API refuses", async () => {
    mocks.deleteAccount.mockRejectedValue(
      new ApiError(403, "Password is incorrect"),
    );
    const { result } = renderHook(() => useDeleteAccount(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.deleteAccount(payload));

    await waitFor(() =>
      expect(result.current.deleteError).toBeInstanceOf(ApiError),
    );
    expect(result.current.isDeleting).toBe(false);
    expect(mocks.clearLocalSession).not.toHaveBeenCalled();
  });

  it("should clear the error on reset", async () => {
    mocks.deleteAccount.mockRejectedValue(new ApiError(500));
    const { result } = renderHook(() => useDeleteAccount(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.deleteAccount(payload));
    await waitFor(() => expect(result.current.deleteError).not.toBe(null));
    act(() => result.current.resetDeleteError());

    await waitFor(() => expect(result.current.deleteError).toBe(null));
  });
});
