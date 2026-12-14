import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CatalogueView } from "@/components/shop/CatalogueView";
import { products } from "@/data/products";
import type { CatalogueSearchParams } from "@/lib/catalogue-query";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop the ITS MANISHA FASHION demo catalogue of sarees, sets, kurtis, western pieces and accessories.",
};

export default function ShopPage({ searchParams }: { searchParams: Promise<CatalogueSearchParams> }) {
  return (
    <>
      <PageHeader
        eyebrow="The boutique"
        title="Shop"
        description="A demo wardrobe. Filter by category, price and availability, then sort by newest or price. Photographs and prices are placeholders."
      />
      <CatalogueView products={products} searchParams={searchParams} />
    </>
  );
}
