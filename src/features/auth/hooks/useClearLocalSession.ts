"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useCartStore } from "@/store/useCartStore";

// Forgets the signed-in user in this browser once the server has ended the
// session (logout, logout on all devices, account deletion).
export function useClearLocalSession() {
  const { logout: clearUser } = useAuth();
  const queryClient = useQueryClient();
  const clearCart = useCartStore((state) => state.clearCart);
  const router = useRouter();

  return () => {
    clearUser();
    clearCart();
    // Anything fetched for the old user is dropped, so the next person to
    // log in on this browser can't be served their data from cache.
    queryClient.clear();
    router.replace("/");
  };
}
