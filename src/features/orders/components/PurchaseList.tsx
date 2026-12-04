import { DownloadButton } from "@/features/checkout/components/DownloadButton";
import type { IPurchaseOrder } from "@/features/orders/types/order.types";

interface IPurchaseListProps {
  orders: IPurchaseOrder[];
}

// Presentational: the buyer's paid orders, each item with its download.
export const PurchaseList = ({ orders }: IPurchaseListProps) => (
  <div className="max-w-2xl mx-auto my-16">
    <h1 className="text-2xl font-bold mb-6">My purchases</h1>
    <div className="flex flex-col gap-6">
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-card text-card-foreground p-6 border border-border rounded-xl shadow-sm"
        >
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
            <span>
              Order placed {new Date(order.createdAt).toLocaleDateString()}
            </span>
            <span>${Number(order.totalAmount).toFixed(2)}</span>
          </div>
          <ul className="flex flex-col gap-3">
            {order.items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4"
              >
                <span className="font-medium">{item.worksheet.title}</span>
                <DownloadButton worksheetId={item.worksheetId} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);
