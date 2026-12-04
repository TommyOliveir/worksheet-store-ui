"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Clock, LogIn, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/useCartStore";
import { StatusCard } from "@/shared/components/StatusCard";
import { ContinueShoppingButton } from "@/shared/components/ContinueShoppingButton";
import { useAuth } from "@/features/auth/context/AuthContext";
import { orderKeys } from "@/features/orders/queries/orderQueries";
import { useVerifyCheckoutSession } from "@/features/checkout/hooks/useVerifyCheckoutSession";
import { OrderSummary } from "@/features/checkout/components/OrderSummary";
import { VerifyingPaymentCard } from "@/features/checkout/components/VerifyingPaymentCard";
import type {
  CheckoutSessionStatus,
  IVerifiedCheckoutSession,
} from "@/features/checkout/types/order.types";

const SESSION_STATUS_VIEWS: Record<
  CheckoutSessionStatus,
  (session: IVerifiedCheckoutSession) => ReactNode
> = {
  pending: () => (
    <StatusCard
      icon={<Clock className="size-12 text-muted-foreground" />}
      title="Payment processing"
      description="Your payment is still being processed. This page will update automatically as soon as it's confirmed."
    >
      <ContinueShoppingButton />
    </StatusCard>
  ),
  failed: () => (
    <StatusCard
      icon={<XCircle className="size-12 text-destructive" />}
      title="Payment was not completed"
      description="Your payment could not be confirmed. You have not been charged. Please try checking out again."
    >
      <ContinueShoppingButton />
    </StatusCard>
  ),
  paid: (session) => <OrderSummary order={session} />,
};

export const OrderSuccessContent = () => {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCartStore((state) => state.clearCart);
  const queryClient = useQueryClient();
  const { isAuthenticated, isHydrated } = useAuth();

  const { data, isPending, isError, error, refetch, isRefetching } =
    useVerifyCheckoutSession(isAuthenticated ? sessionId : null);

  useEffect(() => {
    if (data?.status === "paid") {
      clearCart();
      // Purchases are cached for minutes; without this the product page
      // would still offer "Add to Cart" for what was just bought.
      queryClient.invalidateQueries({ queryKey: orderKeys.mine() });
    }
  }, [data?.status, clearCart, queryClient]);

  if (!sessionId) {
    return (
      <StatusCard
        icon={<XCircle className="size-12 text-destructive" />}
        title="Missing order reference"
        description="We couldn't find a checkout session to verify. If you just completed a payment, check your email for a receipt."
      >
        <ContinueShoppingButton />
      </StatusCard>
    );
  }

  if (!isHydrated) {
    return null;
  }

  if (!isAuthenticated) {
    const redirect = `/order/success?${searchParams.toString()}`;
    return (
      <StatusCard
        icon={<LogIn className="size-12 text-primary" />}
        title="Log in to view your order"
        description="For your security, order details and downloads are only available to the account that made the purchase."
      >
        <Button
          className="mt-6"
          nativeButton={false}
          render={
            <Link href={`/login?redirect=${encodeURIComponent(redirect)}`}>
              Log in
            </Link>
          }
        />
      </StatusCard>
    );
  }

  if (isPending) {
    return <VerifyingPaymentCard />;
  }

  if (isError) {
    return (
      <StatusCard
        icon={<XCircle className="size-12 text-destructive" />}
        title="We couldn't verify your payment"
        description={
          error instanceof Error
            ? error.message
            : "Something went wrong while confirming your order. Please try again."
        }
      >
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => refetch()}
            disabled={isRefetching}
          >
            {isRefetching ? "Retrying..." : "Try again"}
          </Button>
          <ContinueShoppingButton />
        </div>
      </StatusCard>
    );
  }

  return SESSION_STATUS_VIEWS[data.status](data);
};
