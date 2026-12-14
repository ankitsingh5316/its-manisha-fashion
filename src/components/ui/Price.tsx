import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export function Price({
  price,
  salePrice,
  className,
}: {
  price: number;
  salePrice?: number;
  className?: string;
}) {
  const onSale = typeof salePrice === "number" && salePrice < price;
  if (!onSale) {
    return <p className={cn("text-sm text-espresso", className)}>{formatPrice(price)}</p>;
  }
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2 text-sm text-espresso", className)}>
      <span>{formatPrice(salePrice)}</span>
      <span className="text-muted line-through">{formatPrice(price)}</span>
    </p>
  );
}
