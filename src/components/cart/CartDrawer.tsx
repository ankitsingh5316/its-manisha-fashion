"use client";

import { CartContents } from "@/components/cart/CartContents";
import { Drawer } from "@/components/ui/Drawer";
import { useStore } from "@/context/StoreProvider";

export function CartDrawer() {
  const { cartOpen, closeCart } = useStore();
  return (
    <Drawer open={cartOpen} title="Your bag" onClose={closeCart}>
      <CartContents onNavigate={closeCart} showPageLink />
    </Drawer>
  );
}
