"use client";

import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { useStore } from "@/context/StoreProvider";
import { getProductById } from "@/lib/catalog";
import { buttonClass } from "@/lib/styles";

export function WishlistContents({ onNavigate, showPageLink = false }: { onNavigate?: () => void; showPageLink?: boolean }) {
  const { wishlist, hydrated, toggleWishlist } = useStore();
  const pieces = wishlist.flatMap((id) => {
    const product = getProductById(id);
    return product ? [product] : [];
  });

  if (!hydrated) {
    return <p className="px-5 py-10 text-sm text-cocoa">Opening your wishlist…</p>;
  }

  if (!pieces.length) {
    return (
      <div className="px-5 py-16">
        <h3 className="font-serif text-3xl text-espresso">Nothing saved yet</h3>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-cocoa">Save a piece and it will stay in this browser.</p>
        <Link href="/shop" onClick={onNavigate} className={buttonClass("primary", "mt-8")}>
          Browse the edit
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ul className="divide-y divide-line px-5">
        {pieces.map((product) => (
          <li key={product.id} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 py-5 min-[390px]:grid-cols-[88px_minmax(0,1fr)] min-[390px]:gap-4">
            <Link href={`/product/${product.slug}`} onClick={onNavigate} className="relative aspect-[3/4] bg-beige">
              <Image src={product.images[0]} alt="" fill sizes="88px" className="object-cover" />
            </Link>
            <div>
              <Link href={`/product/${product.slug}`} onClick={onNavigate} className="font-serif text-lg leading-snug text-espresso min-[390px]:text-xl">
                {product.name}
              </Link>
              <Price price={product.price} salePrice={product.salePrice} className="mt-2" />
              <button type="button" className="mt-2 flex min-h-11 items-center text-[11px] uppercase tracking-[0.14em] text-cocoa" onClick={() => toggleWishlist(product.id)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      {showPageLink ? (
        <div className="px-5 py-5">
          <Link href="/wishlist" onClick={onNavigate} className="text-[11px] uppercase tracking-[0.16em] text-espresso">
            View wishlist
          </Link>
        </div>
      ) : null}
    </div>
  );
}
