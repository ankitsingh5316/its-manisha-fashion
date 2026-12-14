import Image from "next/image";
import { brand } from "@/config/brand";

export function StudioBanner() {
  return (
    <section aria-label={`${brand.studioName} banner`} className="bg-[#f7f1ea]">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-6 min-[390px]:px-5 md:px-10 md:py-10">
        <Image
          src={brand.banner}
          alt={`${brand.studioName}. ${brand.ownerRole} ${brand.owner}, ${brand.credential}. ${brand.bannerLine}. ${brand.addressLines.join(", ")}. ${brand.handle}. ${brand.phoneDisplay}.`}
          width={306}
          height={138}
          className="h-auto w-full"
          sizes="(min-width: 1100px) 1020px, 100vw"
        />
      </div>
    </section>
  );
}
