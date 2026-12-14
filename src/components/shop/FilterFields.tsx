"use client";

import { categories } from "@/data/categories";
import { priceFilters } from "@/data/filters";

export function FilterFields({
  idPrefix,
  category,
  price,
  inStock,
  onCategory,
  onPrice,
  onStock,
  onClear,
  canClear,
}: {
  idPrefix: string;
  category: string;
  price: string;
  inStock: boolean;
  onCategory: (value: string) => void;
  onPrice: (value: string) => void;
  onStock: (value: boolean) => void;
  onClear: () => void;
  canClear: boolean;
}) {
  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="text-[11px] uppercase tracking-[0.2em] text-espresso">Category</legend>
        <div className="mt-4 space-y-2">
          <FilterRadio id={`${idPrefix}-category-all`} name={`${idPrefix}-category`} label="All pieces" checked={category === "all"} onChange={() => onCategory("all")} />
          {categories.map((item) => (
            <FilterRadio
              key={item.slug}
              id={`${idPrefix}-category-${item.slug}`}
              name={`${idPrefix}-category`}
              label={item.name}
              checked={category === item.slug}
              onChange={() => onCategory(item.slug)}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-[11px] uppercase tracking-[0.2em] text-espresso">Price</legend>
        <div className="mt-4 space-y-2">
          {priceFilters.map((item) => (
            <FilterRadio
              key={item.id}
              id={`${idPrefix}-price-${item.id}`}
              name={`${idPrefix}-price`}
              label={item.label}
              checked={price === item.id}
              onChange={() => onPrice(item.id)}
            />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-[11px] uppercase tracking-[0.2em] text-espresso">Availability</legend>
        <label className="mt-4 flex min-h-11 items-center gap-3 text-sm text-cocoa" htmlFor={`${idPrefix}-stock`}>
          <input
            id={`${idPrefix}-stock`}
            type="checkbox"
            checked={inStock}
            onChange={(event) => onStock(event.target.checked)}
            className="h-5 w-5 accent-espresso"
          />
          In stock only
        </label>
      </fieldset>
      <button type="button" className="flex min-h-11 items-center text-[11px] uppercase tracking-[0.16em] text-espresso disabled:opacity-40" onClick={onClear} disabled={!canClear}>
        Clear filters
      </button>
    </div>
  );
}

function FilterRadio({
  id,
  name,
  label,
  checked,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-cocoa">
      <input id={id} type="radio" name={name} checked={checked} onChange={onChange} className="h-5 w-5 accent-espresso" />
      {label}
    </label>
  );
}
