import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";
import { collections } from "@/data/collections";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/shop", "/new-arrivals", "/collections", "/about", "/contact", "/cart", "/wishlist", "/privacy", "/terms", "/shipping-returns"];
  const now = "2026-12-14";
  return [
    ...paths.map((path) => ({
      url: `${brand.siteUrl}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...products.map((product) => ({
      url: `${brand.siteUrl}/product/${product.slug}`,
      lastModified: product.createdAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...collections.map((collection) => ({
      url: `${brand.siteUrl}/collections/${collection.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
