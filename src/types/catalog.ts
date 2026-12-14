export type CategorySlug =
  | "ethnic-wear"
  | "sarees"
  | "kurtis"
  | "suits-sets"
  | "western-wear"
  | "accessories";

export type CollectionSlug = "ivory-edit" | "festive-evening" | "daylight";

export type Swatch = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  details: string[];
  category: CategorySlug;
  collection?: CollectionSlug;
  price: number;
  salePrice?: number;
  images: string[];
  sizes: string[];
  colors: Swatch[];
  stock: number;
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  createdAt: string;
  /** Every catalogue entry in this project is demonstration content. */
  demo: true;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Collection = {
  slug: CollectionSlug;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export type Testimonial = {
  id: string;
  quote: string;
  attribution: string;
  context: string;
};

export type NavItem = {
  href: string;
  label: string;
};
