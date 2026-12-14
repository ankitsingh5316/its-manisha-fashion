import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import type { PriceFilterId, SortId } from "@/data/filters";
import { products } from "@/data/products";
import type { CategorySlug, CollectionSlug, Product } from "@/types/catalog";

export function effectivePrice(product: Product) {
  if (product.salePrice && product.salePrice < product.price) return product.salePrice;
  return product.price;
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function matchesPrice(amount: number, filter: string) {
  switch (filter as PriceFilterId) {
    case "under-2000":
      return amount < 2000;
    case "2000-5000":
      return amount >= 2000 && amount < 5000;
    case "5000-10000":
      return amount >= 5000 && amount < 10000;
    case "above-10000":
      return amount >= 10000;
    default:
      return true;
  }
}

export function matchesQuery(product: Product, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const category = getCategory(product.category)?.name ?? "";
  const colors = product.colors.map((color) => color.name).join(" ");
  const haystack = [product.name, product.description, product.details.join(" "), category, colors]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}

export function sortProducts(list: Product[], sort: string) {
  const items = [...list];
  const key = (["newest", "price-asc", "price-desc"].includes(sort) ? sort : "newest") as SortId;
  items.sort((a, b) => {
    if (key === "price-asc") return effectivePrice(a) - effectivePrice(b) || a.name.localeCompare(b.name);
    if (key === "price-desc") return effectivePrice(b) - effectivePrice(a) || a.name.localeCompare(b.name);
    return b.createdAt.localeCompare(a.createdAt) || a.name.localeCompare(b.name);
  });
  return items;
}

export type CatalogueQuery = {
  category?: string;
  price?: string;
  sort?: string;
  query?: string;
  inStock?: boolean;
};

export function filterProducts(list: Product[], options: CatalogueQuery) {
  const filtered = list.filter((product) => {
    if (options.category && options.category !== "all" && product.category !== options.category) return false;
    if (options.inStock && product.stock <= 0) return false;
    if (!matchesPrice(effectivePrice(product), options.price ?? "all")) return false;
    if (!matchesQuery(product, options.query ?? "")) return false;
    return true;
  });
  return sortProducts(filtered, options.sort ?? "newest");
}

export function getNewArrivals() {
  return sortProducts(
    products.filter((product) => product.isNew),
    "newest",
  );
}

export function getBestSellers() {
  return products.filter((product) => product.isBestSeller);
}

export function getByCategory(slug: CategorySlug) {
  return products.filter((product) => product.category === slug);
}

export function getByCollection(slug: CollectionSlug | string) {
  return products.filter((product) => product.collection === slug);
}

export function getRelated(product: Product, limit = 4) {
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category);
  const others = products.filter((item) => item.id !== product.id && item.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function hasSingleVariant(product: Product) {
  return product.sizes.length === 1 && product.colors.length === 1;
}
