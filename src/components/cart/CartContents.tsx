"use client";

import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { useStore } from "@/context/StoreProvider";
import { cartSubtotal, resolveCart, shippingFor } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { buttonClass } from "@/lib/styles";
import { cartEnquiryMessage, whatsappHref } from "@/lib/whatsapp";

export function CartContents({ onNavigate, showPageLink = false }: { onNavigate?: () => void; showPageLink?: boolean }) {
  const { cart, hydrated, updateQuantity, removeFromCart } = useStore();
  const lines = resolveCart(cart);
  const subtotal = cartSubtotal(cart);
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  if (!hydrated) {
    return <p className="px-5 py-10 text-sm text-cocoa">Opening your bag…</p>;
  }

  if (!lines.length) {
    return (
      <div className="flex h-full flex-col items-start justify-center px-5 py-16">
        <h3 className="font-serif text-3xl text-espresso">Your bag is empty</h3>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-cocoa">When you add a piece, it will wait here in this browser.</p>
        <Link href="/shop" onClick={onNavigate} className={buttonClass("primary", "mt-8")}>
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <ul className="flex-1 divide-y divide-line px-5">
        {lines.map((line) => (
          <li key={`${line.item.productId}-${line.item.size}-${line.item.color}`} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 py-5 min-[390px]:grid-cols-[88px_minmax(0,1fr)] min-[390px]:gap-4">
            <Link href={`/product/${line.product.slug}`} onClick={onNavigate} className="relative aspect-[3/4] bg-beige">
              <Image src={line.product.images[0]} alt="" fill sizes="88px" className="object-cover" />
            </Link>
            <div>
              <Link href={`/product/${line.product.slug}`} onClick={onNavigate} className="font-serif text-lg leading-snug text-espresso min-[390px]:text-xl">
                {line.product.name}
              </Link>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-cocoa">
                {line.item.size} · {line.item.color}
              </p>
              <p className="mt-2 text-sm">{formatPrice(line.lineTotal)}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <div className="inline-flex border border-line" role="group" aria-label={`Quantity for ${line.product.name}`}>
                  <button
                    type="button"
                    className="h-11 w-11"
                    aria-label="Decrease quantity"
                    onClick={() => updateQuantity(line.item.productId, line.item.size, line.item.color, line.item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="flex h-11 min-w-8 items-center justify-center px-1 text-sm">{line.item.quantity}</span>
                  <button
                    type="button"
                    className="h-11 w-11"
                    aria-label="Increase quantity"
                    onClick={() => updateQuantity(line.item.productId, line.item.size, line.item.color, line.item.quantity + 1)}
                    disabled={line.item.quantity >= line.product.stock}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="flex min-h-11 items-center text-[11px] uppercase tracking-[0.14em] text-cocoa"
                  onClick={() => removeFromCart(line.item.productId, line.item.size, line.item.color)}
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t border-line px-5 py-5">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</dd>
          </div>
          <div className="flex justify-between font-medium text-espresso">
            <dt>Estimated total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Payments are not taken on this website. Send the bag to the studio on WhatsApp to enquire.
          {brand.whatsappIsPlaceholder ? " The WhatsApp number is a placeholder in src/config/brand.ts." : ""}
        </p>
        <button
          type="button"
          onClick={() => window.open(whatsappHref(cartEnquiryMessage(lines, subtotal, shipping)), "_blank", "noopener,noreferrer")}
          className={buttonClass("primary", "mt-4 w-full")}
        >
          Enquire on WhatsApp
        </button>
        {showPageLink ? (
          <Link href="/cart" onClick={onNavigate} className="mt-3 block text-center text-[11px] uppercase tracking-[0.16em] text-cocoa">
            View bag
          </Link>
        ) : (
          <Link href="/shop" onClick={onNavigate} className="mt-3 block text-center text-[11px] uppercase tracking-[0.16em] text-cocoa">
            Continue shopping
          </Link>
        )}
      </div>
    </div>
  );
}
