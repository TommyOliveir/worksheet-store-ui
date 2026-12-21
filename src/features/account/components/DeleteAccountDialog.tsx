"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { IDeleteAccountPayload } from "@/features/account/types/account.types";

interface IDeleteAccountDialogProps {
  open: boolean;
  onClose: () => void;
  email: string;
  isDeleting: boolean;
  errorMessage: string | null;
  onConfirm: (payload: IDeleteAccountPayload) => void;
}

interface IDeleteAccountFormProps {
  email: string;
  isDeleting: boolean;
  errorMessage: string | null;
  onCancel: () => void;
  onConfirm: (payload: IDeleteAccountPayload) => void;
}

function deleteAccountSchema(email: string) {
  return z.object({
    confirmEmail: z
      .string()
      .refine(
        (value) => value.trim().toLowerCase() === email.toLowerCase(),
        "Type the email of this account",
      ),
    password: z.string(),
  });
}

type DeleteAccountFormValues = z.infer<ReturnType<typeof deleteAccountSchema>>;

// Rendered only while the dialog is open, so it starts empty every time.
const DeleteAccountForm = ({
  email,
  isDeleting,
  errorMessage,
  onCancel,
  onConfirm,
}: IDeleteAccountFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DeleteAccountFormValues>({
    resolver: zodResolver(deleteAccountSchema(email)),
    defaultValues: { confirmEmail: "", password: "" },
  });

  const onSubmit = ({ confirmEmail, password }: DeleteAccountFormValues) => {
    onConfirm({ confirmEmail, password: password || undefined });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="confirmEmail" className="text-sm font-medium">
          Type <strong>{email}</strong> to confirm
        </label>
        <Input
          id="confirmEmail"
          type="email"
          autoComplete="off"
          className="h-9"
          aria-invalid={Boolean(errors.confirmEmail)}
          {...register("confirmEmail")}
        />
        {errors.confirmEmail && (
          <p className="text-xs text-destructive">
            {errors.confirmEmail.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="deletePassword" className="text-sm font-medium">
          Password
        </label>
        <Input
          id="deletePassword"
          type="password"
          autoComplete="current-password"
          className="h-9"
          {...register("password")}
        />
        <p className="text-xs text-muted-foreground">
          Leave empty if you only sign in with Google.
        </p>
      </div>
      {errorMessage && (
        <p className="text-sm text-destructive">{errorMessage}</p>
      )}
      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isDeleting}
        >
          Cancel
        </Button>
        <Button type="submit" variant="destructive" disabled={isDeleting}>
          {isDeleting ? "Deleting..." : "Delete my account"}
        </Button>
      </DialogFooter>
    </form>
  );
};

// Presentational: the parent owns `open` and the request.
export const DeleteAccountDialog = ({
  open,
  onClose,
  email,
  isDeleting,
  errorMessage,
  onConfirm,
}: IDeleteAccountDialogProps) => (
  <Dialog
    open={open}
    onOpenChange={(next) => {
      // No closing halfway through: the request would finish unseen.
      if (!next && !isDeleting) {
        onClose();
      }
    }}
  >
    <DialogContent showCloseButton={!isDeleting}>
      <DialogHeader>
        <DialogTitle>Delete your account?</DialogTitle>
        <DialogDescription>
          This signs you out everywhere and removes your name and email. You
          lose access to your purchased worksheets. This can&apos;t be undone.
        </DialogDescription>
      </DialogHeader>
      <DeleteAccountForm
        email={email}
        isDeleting={isDeleting}
        errorMessage={errorMessage}
        onCancel={onClose}
        onConfirm={onConfirm}
      />
    </DialogContent>
  </Dialog>
);
