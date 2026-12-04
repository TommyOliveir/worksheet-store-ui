import { Suspense } from "react";
import { OrderSuccessContent } from "@/features/checkout/components/OrderSuccessContent";
import { VerifyingPaymentCard } from "@/features/checkout/components/VerifyingPaymentCard";

const OrderSuccessPage = () => (
  <Suspense fallback={<VerifyingPaymentCard />}>
    <OrderSuccessContent />
  </Suspense>
);

export default OrderSuccessPage;
