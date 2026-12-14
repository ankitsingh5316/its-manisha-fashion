import Image from "next/image";
import { brand } from "@/config/brand";
import { instagramShots } from "@/data/instagram";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/lib/styles";

export function InstagramGallery() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <p className="break-all text-[11px] uppercase tracking-[0.12em] text-cocoa min-[390px]:tracking-[0.2em] sm:tracking-[0.28em]">{brand.handle}</p>
        <h2 className="mt-3 font-serif text-[clamp(1.85rem,8vw,3rem)] text-espresso md:text-5xl">Follow Our Fashion Journey</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cocoa">
          The grid uses licensed stand-in photographs. Add the studio&apos;s own Instagram images when you have permission to use them.
        </p>
        <ul className="mt-8 grid grid-cols-3 gap-1.5 md:mt-10 md:gap-2 lg:grid-cols-6 lg:gap-3">
          {instagramShots.map((shot) => (
            <li key={shot.src} className="min-w-0">
              <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square bg-beige">
                <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                <span className="absolute bottom-1 left-1 bg-cream/90 px-1 py-0.5 text-[8px] uppercase tracking-[0.08em] text-espresso min-[390px]:bottom-2 min-[390px]:left-2 min-[390px]:px-2 min-[390px]:text-[10px] min-[390px]:tracking-[0.14em]">
                  Demo
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "mt-8 w-full sm:w-auto md:mt-10")}>
          Follow on Instagram
        </a>
      </Container>
    </section>
  );
}
