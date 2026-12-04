"use client";

import Link from "next/link";
import { Loader2, LogIn, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useMyOrders } from "@/features/orders/hooks/useMyOrders";
import { StatusCard } from "@/shared/components/StatusCard";
import { ContinueShoppingButton } from "@/shared/components/ContinueShoppingButton";
import { PurchaseList } from "@/features/orders/components/PurchaseList";

export const MyPurchasesContent = () => {
  const { user, isAuthenticated, isHydrated } = useAuth();
  const { data, isPending, isError, refetch, isRefetching } = useMyOrders(
    user?.id,
  );

  if (!isHydrated) {
    return null;
  }

  if (!isAuthenticated) {
    return (
      <StatusCard
        icon={<LogIn className="size-12 text-primary" />}
        title="Log in to see your purchases"
        description="Your purchased worksheets are only available to download from your own account."
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={
            <Link href={`/login?redirect=${encodeURIComponent("/purchases")}`}>
              Log in
            </Link>
          }
        />
      </StatusCard>
    );
  }

  if (isPending) {
    return (
      <StatusCard
        icon={<Loader2 className="size-12 text-primary animate-spin" />}
        title="Loading your purchases..."
        description="Just a moment."
      />
    );
  }

  if (isError) {
    return (
      <StatusCard
        icon={<XCircle className="size-12 text-destructive" />}
        title="Couldn't load your purchases"
        description="Something went wrong. Please try again."
      >
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => refetch()}
          disabled={isRefetching}
        >
          {isRefetching ? "Retrying..." : "Try again"}
        </Button>
      </StatusCard>
    );
  }

  if (!data || data.length === 0) {
    return (
      <StatusCard
        icon={<XCircle className="size-12 text-muted-foreground" />}
        title="No purchases yet"
        description="Worksheets you buy will show up here, ready to download anytime."
      >
        <ContinueShoppingButton />
      </StatusCard>
    );
  }

  return <PurchaseList orders={data} />;
};
