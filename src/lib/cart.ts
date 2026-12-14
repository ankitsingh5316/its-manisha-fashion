import { brand } from "@/config/brand";
import { effectivePrice, getProductById } from "@/lib/catalog";
import type { CartItem, Product } from "@/types/catalog";

export type ResolvedLine = {
  item: CartItem;
  product: Product;
  unitPrice: number;
  lineTotal: number;
};

export function resolveCart(items: CartItem[]): ResolvedLine[] {
  return items.flatMap((item) => {
    const product = getProductById(item.productId);
    if (!product) return [];
    const unitPrice = effectivePrice(product);
    return [{ item, product, unitPrice, lineTotal: unitPrice * item.quantity }];
  });
}

export function cartSubtotal(items: CartItem[]) {
  return resolveCart(items).reduce((sum, line) => sum + line.lineTotal, 0);
}

export function shippingFor(subtotal: number) {
  if (subtotal <= 0) return 0;
  if (subtotal >= brand.freeShippingThreshold) return 0;
  return brand.flatShipping;
}
