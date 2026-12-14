import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { collections } from "@/data/collections";
import { buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Collections",
  description: "Sample campaigns for ITS MANISHA FASHION: The Ivory Edit, Festive Evening and Daylight.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Campaigns"
        title="Collections"
        description="Three sample edits. Rename them, and point them at the studio's own photographs, in src/data/collections.ts."
      />
      <Container className="grid gap-8 py-10 md:gap-10 md:py-14">
        {collections.map((collection) => (
          <article key={collection.slug} className="grid overflow-hidden border border-line md:grid-cols-2">
            <div className="relative aspect-[5/4] md:aspect-auto md:min-h-[320px]">
              <Image src={collection.image} alt={collection.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-col justify-center px-4 py-8 min-[390px]:px-6 md:px-12 md:py-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa">{collection.eyebrow}</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,8vw,2.5rem)] text-espresso">{collection.name}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-cocoa">{collection.description}</p>
              <Link href={`/collections/${collection.slug}`} className={buttonClass("primary", "mt-8 w-full sm:w-auto sm:self-start")}>
                Shop Collection
              </Link>
            </div>
          </article>
        ))}
      </Container>
    </>
  );
}
