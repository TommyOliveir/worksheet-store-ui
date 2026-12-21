"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { IAuthUser } from "@/shared/types/user";
import { authErrorMessage } from "@/features/auth/lib/authErrorMessage";
import { useDeleteAccount } from "@/features/account/hooks/useDeleteAccount";
import { DeleteAccountDialog } from "@/features/account/components/DeleteAccountDialog";

interface IDeleteAccountSectionProps {
  user: IAuthUser;
}

// Container: the danger zone. Only buyers can delete themselves; the API
// refuses teacher and admin accounts as well.
export const DeleteAccountSection = ({ user }: IDeleteAccountSectionProps) => {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { deleteAccount, isDeleting, deleteError, resetDeleteError } =
    useDeleteAccount();

  const closeDialog = () => {
    setIsDeleteOpen(false);
    resetDeleteError();
  };

  return (
    <section className="bg-card text-card-foreground p-6 border border-destructive/30 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold">Delete account</h2>
      {user.role === "BUYER" ? (
        <>
          <p className="mt-1 text-sm text-muted-foreground">
            Permanently removes your personal details and signs you out
            everywhere. Your purchased worksheets will no longer be available to
            you.
          </p>
          <Button
            variant="destructive"
            className="mt-5"
            onClick={() => setIsDeleteOpen(true)}
          >
            Delete account
          </Button>
          <DeleteAccountDialog
            open={isDeleteOpen}
            onClose={closeDialog}
            email={user.email}
            isDeleting={isDeleting}
            errorMessage={authErrorMessage(deleteError)}
            onConfirm={(payload) => deleteAccount(payload)}
          />
        </>
      ) : (
        <p className="mt-1 text-sm text-muted-foreground">
          Teacher and admin accounts can&apos;t be deleted here. Please contact
          support.
        </p>
      )}
    </section>
  );
};
