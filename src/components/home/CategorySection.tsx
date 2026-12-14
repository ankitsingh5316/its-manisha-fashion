import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { categories } from "@/data/categories";

export function CategorySection() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.28em] text-cocoa">The edit</p>
        <h2 className="mt-3 font-serif text-[clamp(1.85rem,8vw,3rem)] text-espresso md:text-5xl">Shop by Category</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cocoa">
          These categories are editable and shown as a demo catalogue. They are not a claim about the Instagram studio&apos;s current assortment.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-2.5 min-[390px]:gap-3 md:mt-10 md:grid-cols-3 md:gap-5">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={`/shop?category=${category.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-beige">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-ivory min-[390px]:p-4 md:p-5">
                  <h3 className="font-serif text-xl leading-tight min-[390px]:text-2xl md:text-3xl">{category.name}</h3>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.2em]">Explore</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
