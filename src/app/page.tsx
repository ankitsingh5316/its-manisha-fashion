import { Suspense } from "react";
import { BrandStory } from "@/components/home/BrandStory";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { HeroSection } from "@/components/home/HeroSection";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { StudioBanner } from "@/components/home/StudioBanner";
import { Newsletter } from "@/components/home/Newsletter";
import { Testimonials } from "@/components/home/Testimonials";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBestSellers, getNewArrivals } from "@/lib/catalog";

async function NewsletterSlot({ searchParams }: { searchParams: Promise<{ newsletter?: string }> }) {
  const { newsletter } = await searchParams;
  return <Newsletter sent={newsletter === "1"} />;
}

export default function HomePage({ searchParams }: { searchParams: Promise<{ newsletter?: string }> }) {
  const arrivals = getNewArrivals().slice(0, 4);
  const sellers = getBestSellers().slice(0, 4);

  return (
    <>
      <HeroSection />
      <StudioBanner />
      <CategorySection />
      <section className="pb-16 md:pb-24">
        <Container>
          <SectionHeading eyebrow="Just landed" title="New Arrivals" href="/new-arrivals" />
          <ProductGrid products={arrivals} />
        </Container>
      </section>
      <FeaturedCollection />
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading eyebrow="Marked in the demo file" title="Best Sellers" href="/shop" />
          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-cocoa md:mb-10">
            These pieces are flagged as sample best sellers in the catalogue. No customer ratings are shown, because none have been supplied.
          </p>
          <ProductGrid products={sellers} />
        </Container>
      </section>
      <BrandStory />
      <InstagramGallery />
      <Testimonials />
      <Suspense fallback={<Newsletter />}>
        <NewsletterSlot searchParams={searchParams} />
      </Suspense>
    </>
  );
}
