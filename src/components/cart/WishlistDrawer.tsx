"use client";

import { WishlistContents } from "@/components/cart/WishlistContents";
import { Drawer } from "@/components/ui/Drawer";
import { useStore } from "@/context/StoreProvider";

export function WishlistDrawer() {
  const { wishlistOpen, closeWishlist } = useStore();
  return (
    <Drawer open={wishlistOpen} title="Wishlist" onClose={closeWishlist}>
      <WishlistContents onNavigate={closeWishlist} showPageLink />
    </Drawer>
  );
}
