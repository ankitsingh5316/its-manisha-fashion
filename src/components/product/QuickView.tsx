"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { CloseIcon } from "@/components/ui/icons";
import { Price } from "@/components/ui/Price";
import { useStore } from "@/context/StoreProvider";
import { getProductBySlug } from "@/lib/catalog";

export function QuickView() {
  const { quickViewSlug, closeQuickView } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  const product = quickViewSlug ? getProductBySlug(quickViewSlug) : undefined;

  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-espresso/40" aria-label="Close quick view" onClick={closeQuickView} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className="relative max-h-[100dvh] w-full overflow-y-auto bg-cream pb-[env(safe-area-inset-bottom)] sm:max-h-[92vh] sm:max-w-4xl"
      >
        <button ref={closeRef} type="button" className="absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center bg-cream" aria-label="Close quick view" onClick={closeQuickView}>
          <CloseIcon />
        </button>
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[3/4] bg-beige">
            <Image src={product.images[0]} alt={`${product.name}. Demo fashion photograph.`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="px-5 py-8 md:px-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa">Quick view · Demo piece</p>
            <h2 id="quick-view-title" className="mt-3 font-serif text-[clamp(1.75rem,7vw,2.25rem)] text-espresso">
              {product.name}
            </h2>
            <Price price={product.price} salePrice={product.salePrice} className="mt-3" />
            <p className="mt-4 text-sm leading-relaxed text-cocoa">{product.description}</p>
            <ProductPurchase key={product.id} product={product} compact />
            <Link href={`/product/${product.slug}`} onClick={closeQuickView} className="mt-6 inline-block text-[11px] uppercase tracking-[0.18em] text-espresso">
              View full details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
