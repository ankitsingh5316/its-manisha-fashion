import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { CatalogueView } from "@/components/shop/CatalogueView";
import { collections } from "@/data/collections";
import { getByCollection, getCollection } from "@/lib/catalog";
import type { CatalogueSearchParams } from "@/lib/catalogue-query";

type CollectionPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<CatalogueSearchParams>;
};

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection" };
  return { title: collection.name, description: collection.description };
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  return (
    <>
      <PageHeader eyebrow={collection.eyebrow} title={collection.name} description={collection.description} />
      <CatalogueView products={getByCollection(collection.slug)} searchParams={searchParams} />
    </>
  );
}
