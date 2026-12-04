import type { ReactNode } from "react";
import type { IWorksheet } from "@/shared/types/worksheet";

interface ICartPanelProps {
  open: boolean;
  onClose: () => void;
  items: IWorksheet[];
  total: number;
  // Set when worksheets the buyer already owns were taken out of the cart.
  showOwnedNotice: boolean;
  onRemove: (worksheetId: string) => void;
  // The checkout action, rendered under the total.
  checkoutAction: ReactNode;
}

// Presentational: the slide-in cart. The parent owns whether it is open.
export const CartPanel = ({
  open,
  onClose,
  items,
  total,
  showOwnedNotice,
  onRemove,
  checkoutAction,
}: ICartPanelProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-xl flex flex-col z-10 p-6">
        <div className="flex justify-between items-center border-b pb-4">
          <h2 className="text-lg font-bold">Your Shopping Cart</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800"
          >
            ✕
          </button>
        </div>

        {showOwnedNotice && (
          <p className="pt-4 text-xs text-slate-500">
            Removed items you already own. Find them in My Purchases.
          </p>
        )}

        <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-4">
          {items.length === 0 ? (
            <p className="text-slate-500 text-center py-8">
              Your cart is empty.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <h4 className="font-semibold text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-500">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t pt-4 flex flex-col gap-4">
            <div className="flex justify-between font-bold text-lg">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            {checkoutAction}
          </div>
        )}
      </div>
    </div>
  );
};
