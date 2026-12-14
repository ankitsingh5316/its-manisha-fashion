import type { Collection } from "@/types/catalog";

/** Demo campaigns. Point each collection at the studio's own story and photographs. */
export const collections: Collection[] = [
  {
    slug: "ivory-edit",
    name: "The Ivory Edit",
    eyebrow: "Collection 01",
    description:
      "Quiet ivories, champagne and soft tailoring. A sample campaign for daylight ceremonies and unhurried evenings.",
    image: "/images/editorial/collection-ivory.jpg",
    imageAlt: "Demo campaign photograph for The Ivory Edit.",
  },
  {
    slug: "festive-evening",
    name: "Festive Evening",
    eyebrow: "Collection 02",
    description:
      "Deeper colour and a finer drape, gathered as a sample edit for invitations and late celebrations.",
    image: "/images/editorial/collection-festive.jpg",
    imageAlt: "Demo campaign photograph for Festive Evening.",
  },
  {
    slug: "daylight",
    name: "Daylight",
    eyebrow: "Collection 03",
    description:
      "Kurtis and easy sets for the hours between errands and celebrations. A demo grouping you can rename.",
    image: "/images/editorial/collection-daylight.jpg",
    imageAlt: "Demo campaign photograph for the Daylight collection.",
  },
];
