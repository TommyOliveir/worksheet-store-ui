"use client";

import { useMutation } from "@tanstack/react-query";
import { deleteAccount } from "@/features/account/api/account";
import { ACCOUNT_DELETED_PARAM } from "@/features/account/constants/accountDeletion";
import { useClearLocalSession } from "@/features/auth/hooks/useClearLocalSession";

// The homepage reads the parameter to confirm the deletion.
const AFTER_DELETE_PATH = `/?${ACCOUNT_DELETED_PARAM}=1`;

export function useDeleteAccount() {
  const clearLocalSession = useClearLocalSession();

  const mutation = useMutation({
    mutationFn: deleteAccount,
    // The API ended every session and cleared the cookies.
    onSuccess: () => clearLocalSession(AFTER_DELETE_PATH),
  });

  return {
    deleteAccount: mutation.mutate,
    isDeleting: mutation.isPending,
    deleteError: mutation.error,
    resetDeleteError: mutation.reset,
  };
}
