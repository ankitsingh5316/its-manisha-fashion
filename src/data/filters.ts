export const priceFilters = [
  { id: "all", label: "All prices" },
  { id: "under-2000", label: "Under ₹2,000" },
  { id: "2000-5000", label: "₹2,000 – ₹5,000" },
  { id: "5000-10000", label: "₹5,000 – ₹10,000" },
  { id: "above-10000", label: "Above ₹10,000" },
] as const;

export const sortOptions = [
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
] as const;

export type PriceFilterId = (typeof priceFilters)[number]["id"];
export type SortId = (typeof sortOptions)[number]["id"];
