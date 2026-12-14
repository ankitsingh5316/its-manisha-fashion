/**
 * Boutique settings taken from the Manisha Boutique banner.
 * WhatsApp number is digits only, with the India country code and no plus sign.
 */
export const brand = {
  name: "ITS MANISHA FASHION",
  wordmark: "ITS MANISHA",
  wordmarkSub: "FASHION",
  studioName: "Manisha Boutique",
  owner: "Manisha Sahani",
  ownerRole: "Owner & Designer",
  credential: "Certified Fashion Designer",
  bannerLine: "Look Good, Feel Good, Be You",
  handle: "@its_manisha_fashion",
  instagramUrl: "https://www.instagram.com/its_manisha_fashion/",
  tagline: "Elegance in Every Thread.",
  supportLine: "Discover styles that celebrate your individuality.",
  description:
    "Manisha Boutique in Domalgarh, Gorakhpur. Designer Manisha Sahani. Custom stitching, bridal wear, designer suits and fashion accessories.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phoneDisplay: "+91 62997 00372",
  phoneTel: "+916299700372",
  phoneIsPlaceholder: false,
  whatsappNumber: "916299700372",
  whatsappIsPlaceholder: false,
  whatsappNumberNote: "",
  addressLines: ["Domalgarh", "Gorakhpur, India"],
  addressIsPlaceholder: false,
  hours: "",
  banner: "/images/brand/manisha-boutique-banner.png",
  services: ["Custom stitching", "Bridal wear", "Designer suits", "Fashion accessories"],
  currency: "INR",
  freeShippingThreshold: 2999,
  flatShipping: 149,
  storage: {
    cart: "imf-cart-v1",
    wishlist: "imf-wishlist-v1",
  },
} as const;
