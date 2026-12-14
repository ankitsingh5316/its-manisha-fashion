"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { FilterFields } from "@/components/shop/FilterFields";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Container } from "@/components/ui/Container";
import { Drawer } from "@/components/ui/Drawer";
import { sortOptions } from "@/data/filters";
import type { CatalogueState } from "@/lib/catalogue-query";
import { buttonClass, fieldClass } from "@/lib/styles";
import type { Product } from "@/types/catalog";

export function ShopCatalogue({ products, state }: { products: Product[]; state: CatalogueState }) {
  const router = useRouter();
  const pathname = usePathname();
  const { category, price, sort, inStock, query } = state;
  const [queryInput, setQueryInput] = useState(query);
  const [syncedQuery, setSyncedQuery] = useState(query);
  const [filtersOpen, setFiltersOpen] = useState(false);

  if (query !== syncedQuery) {
    setSyncedQuery(query);
    setQueryInput(query);
  }

  const update = useCallback(
    (patch: Record<string, string | null>) => {
      const current: Record<string, string | null> = {
        category: category === "all" ? null : category,
        price: price === "all" ? null : price,
        sort: sort === "newest" ? null : sort,
        stock: inStock ? "in" : null,
        q: query || null,
      };
      const next = { ...current, ...patch };
      const params = new URLSearchParams();
      Object.entries(next).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [category, price, sort, inStock, query, pathname, router],
  );

  useEffect(() => {
    if (queryInput.trim() === query) return;
    const handle = window.setTimeout(() => {
      update({ q: queryInput.trim() || null });
    }, 250);
    return () => window.clearTimeout(handle);
  }, [queryInput, query, update]);

  const canClear = category !== "all" || price !== "all" || sort !== "newest" || inStock || Boolean(query);
  const activeFilters = Number(category !== "all") + Number(price !== "all") + Number(inStock) + Number(Boolean(query));

  function clearFilters() {
    setQueryInput("");
    router.replace(pathname, { scroll: false });
    setFiltersOpen(false);
  }

  const fieldProps = {
    category,
    price,
    inStock,
    onCategory: (value: string) => update({ category: value === "all" ? null : value }),
    onPrice: (value: string) => update({ price: value === "all" ? null : value }),
    onStock: (value: boolean) => update({ stock: value ? "in" : null }),
    onClear: clearFilters,
    canClear,
  };

  return (
    <Container className="py-8 md:py-14">
      <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full min-w-0 lg:max-w-md">
          <label htmlFor="catalogue-search" className="text-[11px] uppercase tracking-[0.18em] text-cocoa">
            Search
          </label>
          <input
            id="catalogue-search"
            value={queryInput}
            onChange={(event) => setQueryInput(event.target.value)}
            placeholder="Search this edit"
            enterKeyHint="search"
            autoComplete="off"
            className={`${fieldClass} mt-2`}
          />
        </div>
        <div className="flex w-full min-w-0 flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between lg:w-auto lg:justify-end">
          <p className="text-sm text-cocoa">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="sr-only" htmlFor="catalogue-sort">
            Sort
          </label>
          <select
            id="catalogue-sort"
            value={sort}
            onChange={(event) => update({ sort: event.target.value === "newest" ? null : event.target.value })}
            className="h-12 w-full min-w-0 border border-line bg-cream px-3 text-base lg:w-auto lg:text-sm"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4 lg:hidden">
        <button type="button" className="h-12 w-full border border-espresso text-[11px] uppercase tracking-[0.16em]" onClick={() => setFiltersOpen(true)}>
          Filter{activeFilters ? ` (${activeFilters})` : ""}
        </button>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
        <aside className="hidden lg:block">
          <FilterFields idPrefix="desk" {...fieldProps} />
        </aside>
        <div>
          {products.length ? (
            <ProductGrid products={products} columns="lg:grid-cols-3" />
          ) : (
            <div className="border border-line px-6 py-16">
              <h2 className="font-serif text-3xl text-espresso">No pieces match</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-cocoa">Try another word, or clear the filters to see this edit again.</p>
              <button type="button" className="mt-6 text-[11px] uppercase tracking-[0.16em] text-espresso" onClick={clearFilters}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
      <Drawer open={filtersOpen} title="Filter" onClose={() => setFiltersOpen(false)} side="bottom">
        <div className="px-4 py-6 min-[390px]:px-5">
          <FilterFields idPrefix="mobile" {...fieldProps} />
          <button type="button" className={buttonClass("primary", "mt-8 w-full")} onClick={() => setFiltersOpen(false)}>
            Show {products.length} {products.length === 1 ? "piece" : "pieces"}
          </button>
        </div>
      </Drawer>
    </Container>
  );
}
