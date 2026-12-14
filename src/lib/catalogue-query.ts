import { categories } from "@/data/categories";
import { priceFilters, sortOptions } from "@/data/filters";

export type CatalogueSearchParams = Record<string, string | string[] | undefined>;

export type CatalogueState = {
  category: string;
  price: string;
  sort: string;
  inStock: boolean;
  query: string;
};

function one(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function readCatalogueState(params: CatalogueSearchParams): CatalogueState {
  const categoryParam = one(params.category);
  const priceParam = one(params.price);
  const sortParam = one(params.sort) || "newest";
  return {
    category: categories.some((item) => item.slug === categoryParam) ? categoryParam : "all",
    price: priceFilters.some((item) => item.id === priceParam) ? priceParam : "all",
    sort: sortOptions.some((item) => item.id === sortParam) ? sortParam : "newest",
    inStock: one(params.stock) === "in",
    query: one(params.q).trim(),
  };
}
