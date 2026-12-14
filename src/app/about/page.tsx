import type { Metadata } from "next";
import Link from "next/link";
import { StudioBanner } from "@/components/home/StudioBanner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { brand } from "@/config/brand";
import { buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "About Us",
  description: `${brand.studioName} in ${brand.addressLines.join(", ")}. ${brand.owner}, ${brand.credential}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={brand.studioName}
        title={brand.owner}
        description={`${brand.ownerRole} and ${brand.credential.toLowerCase()} in ${brand.addressLines.join(", ")}. ${brand.bannerLine}.`}
      />
      <StudioBanner />
      <Container className="max-w-3xl py-14 md:py-20">
        <h2 className="font-serif text-[clamp(2rem,8vw,2.5rem)] text-espresso">The boutique</h2>
        <p className="mt-5 text-base leading-relaxed text-cocoa">
          {brand.studioName} belongs to {brand.owner}. The studio is in {brand.addressLines.join(", ")}, and the Instagram is {brand.handle}.
        </p>
        <p className="mt-4 text-base leading-relaxed text-cocoa">
          Call or WhatsApp {brand.phoneDisplay}, or use the contact form to write to the studio.
        </p>
      </Container>
      <Container className="grid gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        {brand.services.map((service) => (
          <article key={service} className="border-t border-line pt-6">
            <h3 className="font-serif text-3xl text-espresso">{service}</h3>
          </article>
        ))}
      </Container>
      <Container className="flex flex-col gap-3 pb-16 sm:flex-row sm:pb-20">
        <a href={`tel:${brand.phoneTel}`} className={buttonClass("primary", "w-full sm:w-auto")}>
          Call the studio
        </a>
        <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "w-full sm:w-auto")}>
          {brand.handle}
        </a>
        <Link href="/contact" className={buttonClass("secondary", "w-full sm:w-auto")}>
          Write to us
        </Link>
      </Container>
    </>
  );
}
