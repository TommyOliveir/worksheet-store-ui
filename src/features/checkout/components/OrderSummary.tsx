import { CircleCheckBig } from "lucide-react";
import { ContinueShoppingButton } from "@/shared/components/ContinueShoppingButton";
import { DownloadButton } from "@/features/checkout/components/DownloadButton";
import type { IVerifiedCheckoutSession } from "@/features/checkout/types/order.types";

interface IOrderSummaryProps {
  order: IVerifiedCheckoutSession;
}

// Presentational: the receipt shown once a checkout session is paid.
export const OrderSummary = ({ order }: IOrderSummaryProps) => (
  <div className="max-w-2xl mx-auto my-16 bg-card text-card-foreground p-8 border border-border rounded-xl shadow-sm">
    <div className="text-center">
      <div className="flex justify-center mb-4">
        <CircleCheckBig className="size-12 text-emerald-500" />
      </div>
      <h1 className="text-2xl font-bold">Thank you for your purchase!</h1>
      <p className="text-muted-foreground mt-2">
        {order.email
          ? `A receipt and download links have been sent to ${order.email}.`
          : "A receipt and download links have been sent to your email address."}
      </p>
    </div>

    <div className="mt-8 border-t border-border pt-6">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">
        Order summary
      </h2>
      <ul className="flex flex-col gap-3">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4">
            <span className="font-medium">{item.title}</span>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground">
                ${item.price.toFixed(2)}
              </span>
              <DownloadButton worksheetId={item.worksheetId} />
            </div>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between font-bold text-lg mt-4 pt-4 border-t border-border">
        <span>Total paid</span>
        <span>${order.total.toFixed(2)}</span>
      </div>
    </div>

    <div className="mt-8 text-center">
      <ContinueShoppingButton />
    </div>
  </div>
);
