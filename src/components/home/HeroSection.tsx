import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/lib/styles";

export function HeroSection() {
  return (
    <section className="grid lg:grid-cols-12">
      <div className="relative h-[58svh] min-h-[280px] max-h-[460px] lg:col-span-7 lg:h-auto lg:max-h-none lg:min-h-[820px]">
        <Image
          src="/images/editorial/hero.jpg"
          alt="Editorial fashion campaign photograph. Demo image, not from the brand Instagram."
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-[center_18%] lg:object-[center_20%]"
        />
      </div>
      <div className="flex min-w-0 flex-col bg-ivory lg:col-span-5">
        <div className="flex flex-1 flex-col justify-center px-4 py-10 min-[390px]:px-6 md:px-12 lg:px-14 lg:py-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-cocoa">New season</p>
          <h1 className="mt-4 max-w-md font-serif text-[clamp(2.35rem,10vw,4.5rem)] leading-[0.95] text-espresso">
            Elegance in Every Thread.
          </h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-cocoa">Discover styles that celebrate your individuality.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className={buttonClass("primary", "w-full sm:w-auto")}>
              Shop Now
            </Link>
            <Link href="/collections" className={buttonClass("secondary", "w-full sm:w-auto")}>
              Explore Collection
            </Link>
          </div>
          <p className="mt-6 text-xs tracking-wide text-muted">Demo campaign imagery</p>
        </div>
        <div className="grid grid-cols-2 border-t border-line">
          <div className="relative min-h-36 sm:min-h-48">
            <Image
              src="/images/editorial/hero-detail.jpg"
              alt="Second editorial fashion photograph for the campaign layout."
              fill
              sizes="(min-width: 1024px) 20vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 items-end bg-beige px-3 py-4 min-[390px]:px-5 md:px-6 md:py-6">
            <p className="font-serif text-lg leading-snug text-espresso min-[390px]:text-xl md:text-2xl">A quieter wardrobe, for celebration and ordinary days.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
