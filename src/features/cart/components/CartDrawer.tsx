"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import { CheckoutButton } from "@/features/checkout/components/CheckoutButton";
import { useOwnedWorksheetIds } from "@/features/orders/hooks/useOwnedWorksheetIds";
import { CartPanel } from "@/features/cart/components/CartPanel";

// Smart component: wires the cart store and the buyer's purchases into the
// presentational CartPanel.
export const CartDrawer = () => {
  const {
    cart,
    isOpen,
    removedOwned,
    toggleCart,
    removeFromCart,
    removeOwnedItems,
    getTotal,
  } = useCartStore();
  const { ownedIds } = useOwnedWorksheetIds();

  // The cart is kept in localStorage, so it can still hold worksheets bought
  // since they were added (in another tab or on another device). Those are
  // taken out rather than charged for twice. `cart` is a dependency so a cart
  // restored from storage after the purchases loaded is checked too.
  useEffect(() => {
    removeOwnedItems(ownedIds);
  }, [cart, ownedIds, removeOwnedItems]);

  return (
    <CartPanel
      open={isOpen}
      onClose={toggleCart}
      items={cart}
      total={getTotal()}
      showOwnedNotice={removedOwned}
      onRemove={removeFromCart}
      checkoutAction={<CheckoutButton />}
    />
  );
};
