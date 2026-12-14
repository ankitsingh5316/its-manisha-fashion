import { Suspense } from "react";
import { ShopCatalogue } from "@/components/shop/ShopCatalogue";
import { CatalogueFallback } from "@/components/shop/CatalogueFallback";
import { filterProducts } from "@/lib/catalog";
import { readCatalogueState, type CatalogueSearchParams } from "@/lib/catalogue-query";
import type { Product } from "@/types/catalog";

export function CatalogueView({
  products,
  searchParams,
}: {
  products: Product[];
  searchParams: Promise<CatalogueSearchParams>;
}) {
  return (
    <Suspense fallback={<CatalogueFallback />}>
      <CatalogueContent products={products} searchParams={searchParams} />
    </Suspense>
  );
}

async function CatalogueContent({
  products,
  searchParams,
}: {
  products: Product[];
  searchParams: Promise<CatalogueSearchParams>;
}) {
  const state = readCatalogueState(await searchParams);
  const results = filterProducts(products, {
    category: state.category,
    price: state.price,
    sort: state.sort,
    query: state.query,
    inStock: state.inStock,
  });

  return <ShopCatalogue products={results} state={state} />;
}
