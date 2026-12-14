"use client";

import Image from "next/image";
import Link from "next/link";
import { HeartIcon } from "@/components/ui/icons";
import { Price } from "@/components/ui/Price";
import { useStore } from "@/context/StoreProvider";
import { getCategory, hasSingleVariant } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalog";

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isWishlisted, addToCart, openCart, openQuickView } = useStore();
  const saved = isWishlisted(product.id);
  const category = getCategory(product.category);
  const soldOut = product.stock <= 0;

  function addFromCard() {
    if (soldOut) return;
    if (!hasSingleVariant(product)) {
      openQuickView(product.slug);
      return;
    }
    const result = addToCart({
      productId: product.id,
      size: product.sizes[0],
      color: product.colors[0].name,
      quantity: 1,
    });
    if (result.ok) openCart();
  }

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div className="relative overflow-hidden bg-beige">
        <Link href={`/product/${product.slug}`} className="relative block aspect-[3/4]">
          <Image
            src={product.images[0]}
            alt={`${product.name}. Demo fashion photograph.`}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={cn("object-cover transition duration-700", product.images[1] && "group-hover:opacity-0")}
          />
          {product.images[1] ? (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          ) : null}
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex gap-2">
          {product.isNew ? <span className="bg-cream px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-espresso">New</span> : null}
          {soldOut ? <span className="bg-espresso px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">Sold out</span> : null}
        </div>
        <button
          type="button"
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center bg-cream/90 text-espresso"
        >
          <HeartIcon filled={saved} />
        </button>
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-cream/95 transition duration-300 group-hover:translate-y-0 lg:block">
          <div className="grid grid-cols-2">
            <button type="button" className="h-11 text-[11px] uppercase tracking-[0.14em]" onClick={() => openQuickView(product.slug)}>
              Quick view
            </button>
            <button
              type="button"
              className="h-11 border-l border-line text-[11px] uppercase tracking-[0.14em] disabled:opacity-40"
              onClick={addFromCard}
              disabled={soldOut}
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 flex min-w-0 flex-1 flex-col">
        <p className="truncate text-[10px] uppercase tracking-[0.16em] text-muted">{category?.name}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.6em] font-serif text-base leading-snug text-espresso min-[390px]:text-lg">
          <Link href={`/product/${product.slug}`} className="hover:text-cocoa">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto pt-2">
          <Price price={product.price} salePrice={product.salePrice} />
          <div className="mt-2.5 flex h-9 border border-line lg:hidden">
            <button
              type="button"
              aria-label={`Quick view ${product.name}`}
              className="min-w-0 flex-1 px-1 text-[10px] font-medium uppercase tracking-[0.16em] text-espresso"
              onClick={() => openQuickView(product.slug)}
            >
              View
            </button>
            <button
              type="button"
              aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to bag`}
              className="min-w-0 flex-1 border-l border-line px-1 text-[10px] font-medium uppercase tracking-[0.16em] text-espresso disabled:opacity-40"
              onClick={addFromCard}
              disabled={soldOut}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
