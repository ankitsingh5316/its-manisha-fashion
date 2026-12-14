import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/catalog";

export function ProductGrid({ products, columns = "lg:grid-cols-4" }: { products: Product[]; columns?: string }) {
  if (!products.length) return null;
  return (
    <ul className={cn("grid grid-cols-2 gap-x-3 gap-y-8 min-[390px]:gap-x-4 min-[390px]:gap-y-10 md:grid-cols-3 md:gap-y-12", columns)}>
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
