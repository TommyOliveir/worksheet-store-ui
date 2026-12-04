import { Loader2 } from "lucide-react";
import { StatusCard } from "@/shared/components/StatusCard";

// Shown both while the page's search params load (Suspense fallback) and
// while the session is being verified, so the two states look the same.
export const VerifyingPaymentCard = () => (
  <StatusCard
    icon={<Loader2 className="size-12 text-primary animate-spin" />}
    title="Verifying your payment..."
    description="Hang tight while we confirm your order with Stripe. This only takes a moment."
  />
);
