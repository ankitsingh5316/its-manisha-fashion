import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/collections";
import { buttonClass } from "@/lib/styles";
import { cn } from "@/lib/cn";

export function FeaturedCollection() {
  return (
    <section className="border-y border-line">
      {collections.map((collection, index) => (
        <article key={collection.slug} className="grid md:grid-cols-2">
          <div className={cn("relative aspect-[5/4] md:aspect-auto md:min-h-[560px]", index % 2 === 1 && "md:order-2")}>
            <Image src={collection.image} alt={collection.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className={cn("flex items-center px-4 py-10 min-[390px]:px-6 md:px-14 md:py-14 lg:px-20", index % 2 === 0 ? "bg-ivory" : "bg-beige")}>
            <div className="w-full max-w-md">
              <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa min-[390px]:tracking-[0.28em]">{collection.eyebrow}</p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,8vw,3rem)] text-espresso md:text-5xl">{collection.name}</h2>
              <p className="mt-5 text-base leading-relaxed text-cocoa">{collection.description}</p>
              <Link href={`/collections/${collection.slug}`} className={buttonClass("primary", "mt-8 w-full sm:w-auto")}>
                Shop Collection
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
