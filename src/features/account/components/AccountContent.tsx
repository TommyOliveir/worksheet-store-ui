"use client";

import Link from "next/link";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/AuthContext";
import { StatusCard } from "@/shared/components/StatusCard";
import { SessionsSection } from "@/features/account/components/SessionsSection";
import { DeleteAccountSection } from "@/features/account/components/DeleteAccountSection";

export const AccountContent = () => {
  const { user, isHydrated } = useAuth();

  if (!isHydrated) {
    return null;
  }

  if (!user) {
    return (
      <StatusCard
        icon={<LogIn className="size-12 text-primary" />}
        title="Log in to manage your account"
        description="Your account settings are only available while you're signed in."
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={
            <Link href={`/login?redirect=${encodeURIComponent("/account")}`}>
              Log in
            </Link>
          }
        />
      </StatusCard>
    );
  }

  return (
    <div className="max-w-2xl mx-auto my-16 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Account settings</h1>
        <p className="mt-1 text-muted-foreground">
          {user.fullName} · {user.email}
        </p>
      </div>
      <SessionsSection userId={user.id} />
      <DeleteAccountSection user={user} />
    </div>
  );
};
