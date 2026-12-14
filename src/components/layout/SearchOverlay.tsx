"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "@/context/StoreProvider";
import { products } from "@/data/products";
import { matchesQuery } from "@/lib/catalog";
import { CloseIcon } from "@/components/ui/icons";
import { Price } from "@/components/ui/Price";

export function SearchOverlay() {
  const { searchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!searchOpen) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, closeSearch]);

  const results = useMemo(() => {
    const needle = query.trim();
    if (!needle) return [];
    return products.filter((product) => matchesQuery(product, needle)).slice(0, 6);
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-cream"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-4 min-[390px]:px-5">
        <form
          className="flex-1"
          onSubmit={(event) => {
            event.preventDefault();
            const needle = query.trim();
            closeSearch();
            router.push(needle ? `/shop?q=${encodeURIComponent(needle)}` : "/shop");
          }}
        >
          <label htmlFor="site-search" className="sr-only">
            Search pieces
          </label>
          <input
            ref={inputRef}
            id="site-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the demo catalogue"
            enterKeyHint="search"
            autoComplete="off"
            className="w-full min-w-0 border-b border-espresso bg-transparent py-3 font-serif text-2xl text-espresso outline-none placeholder:text-muted min-[390px]:text-3xl"
          />
        </form>
        <button type="button" className="flex h-11 w-11 shrink-0 items-center justify-center" aria-label="Close search" onClick={closeSearch}>
          <CloseIcon />
        </button>
      </div>
      <div className="mx-auto max-w-3xl px-4 pb-16 min-[390px]:px-5">
        {query.trim() && results.length === 0 ? (
          <p className="text-cocoa">No pieces match “{query.trim()}”.</p>
        ) : null}
        <ul className="divide-y divide-line">
          {results.map((product) => (
            <li key={product.id}>
              <Link href={`/product/${product.slug}`} onClick={closeSearch} className="flex min-h-14 items-center justify-between gap-4 py-4">
                <span className="min-w-0 font-serif text-xl text-espresso min-[390px]:text-2xl">{product.name}</span>
                <Price price={product.price} salePrice={product.salePrice} />
              </Link>
            </li>
          ))}
        </ul>
        {query.trim() ? (
          <Link
            href={`/shop?q=${encodeURIComponent(query.trim())}`}
            onClick={closeSearch}
            className="mt-6 inline-block text-[11px] uppercase tracking-[0.18em] text-espresso"
          >
            View all results
          </Link>
        ) : (
          <p className="text-sm text-cocoa">Search by piece, colour or category. This looks through the demo catalogue only.</p>
        )}
      </div>
    </div>
  );
}
