import Link from "next/link";
import { brand } from "@/config/brand";
import { buttonClass } from "@/lib/styles";

export function BrandStory() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 min-[390px]:px-5 md:px-10 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa min-[390px]:tracking-[0.28em]">{brand.studioName}</p>
          <h2 className="mt-4 font-serif text-[clamp(2rem,8vw,3rem)] leading-tight text-espresso md:text-5xl">{brand.bannerLine}</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cocoa">
            {brand.studioName} is the studio of {brand.owner}, {brand.ownerRole.toLowerCase()} and {brand.credential.toLowerCase()}, in {brand.addressLines.join(", ")}.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-cocoa">
            The banner lists {brand.services.join(", ")}. Reach the studio on {brand.phoneDisplay} or {brand.handle}.
          </p>
          <Link href="/about" className={buttonClass("secondary", "mt-8 w-full sm:w-auto")}>
            Read Our Story
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {brand.services.map((service) => (
            <li key={service} className="flex min-h-24 items-end border border-line bg-ivory p-4 font-serif text-2xl leading-tight text-espresso">
              {service}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
