import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CatalogueView } from "@/components/shop/CatalogueView";
import { getNewArrivals } from "@/lib/catalog";
import type { CatalogueSearchParams } from "@/lib/catalogue-query";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "New pieces in the ITS MANISHA FASHION demo catalogue.",
};

export default function NewArrivalsPage({ searchParams }: { searchParams: Promise<CatalogueSearchParams> }) {
  return (
    <>
      <PageHeader
        eyebrow="Just landed"
        title="New Arrivals"
        description="Pieces marked as new in the demo catalogue. Filters on this page apply within that selection."
      />
      <CatalogueView products={getNewArrivals()} searchParams={searchParams} />
    </>
  );
}
