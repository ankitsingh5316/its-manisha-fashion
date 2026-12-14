import type { Category } from "@/types/catalog";

/**
 * Editable shop categories for the demo boutique.
 * These labels are not a claim about what @its_manisha_fashion currently sells.
 * Rename, remove, or extend this list to match the studio's own edit.
 */
export const categories: Category[] = [
  {
    slug: "ethnic-wear",
    name: "Ethnic Wear",
    description: "Demo category for occasion silhouettes. Edit it in src/data/categories.ts.",
    image: "/images/categories/ethnic.jpg",
    imageAlt: "Demo editorial photograph used for the Ethnic Wear category.",
  },
  {
    slug: "sarees",
    name: "Sarees",
    description: "Demo category for draped pieces. Replace the image and copy with the studio's sarees.",
    image: "/images/categories/sarees.jpg",
    imageAlt: "Demo editorial photograph used for the Sarees category.",
  },
  {
    slug: "kurtis",
    name: "Kurtis",
    description: "Demo category for everyday kurtis. Confirm the assortment before publishing.",
    image: "/images/categories/kurtis.jpg",
    imageAlt: "Demo editorial photograph used for the Kurtis category.",
  },
  {
    slug: "suits-sets",
    name: "Suits & Sets",
    description: "Demo category for coordinated sets. Swap in the boutique's own sets.",
    image: "/images/categories/suits.jpg",
    imageAlt: "Demo editorial photograph used for the Suits and Sets category.",
  },
  {
    slug: "western-wear",
    name: "Western Wear",
    description: "Demo category for tailored and fluid western pieces.",
    image: "/images/categories/western.jpg",
    imageAlt: "Demo editorial photograph used for the Western Wear category.",
  },
  {
    slug: "accessories",
    name: "Accessories",
    description: "Demo category for jewellery and finishing pieces.",
    image: "/images/categories/accessories.jpg",
    imageAlt: "Demo photograph of jewellery used for the Accessories category.",
  },
];
