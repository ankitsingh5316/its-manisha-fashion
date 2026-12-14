import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { Container } from "@/components/ui/Container";
import { Price } from "@/components/ui/Price";
import { brand } from "@/config/brand";
import { products } from "@/data/products";
import { getCategory, getProductBySlug, getRelated } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.images[0], alt: `${product.name} demo photograph` }] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = getRelated(product);

  return (
    <article>
      <Container className="py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-[11px] uppercase tracking-[0.12em] text-cocoa min-[390px]:tracking-[0.16em] md:mb-8">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-espresso">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className="hover:text-espresso">
                Shop
              </Link>
            </li>
            {category ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/shop?category=${category.slug}`} className="hover:text-espresso">
                    {category.name}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li className="text-espresso" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>
        <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa">{category?.name}</p>
            <h1 className="mt-3 font-serif text-[clamp(2rem,8vw,3rem)] leading-tight text-espresso md:text-5xl">{product.name}</h1>
            <Price price={product.price} salePrice={product.salePrice} className="mt-4 text-base" />
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Demo catalogue piece. The photograph may not show this exact garment. Replace the copy, price and images before launch.
            </p>
            <p className="mt-6 text-base leading-relaxed text-cocoa">{product.description}</p>
            <ProductPurchase key={product.id} product={product} />
            <section className="mt-10 border-t border-line">
              <h2 className="pt-6 font-serif text-2xl text-espresso">Details</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-cocoa">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <h2 className="mt-8 font-serif text-2xl text-espresso">Shipping</h2>
              <p className="mt-4 text-sm leading-relaxed text-cocoa">
                Sample policy: complimentary shipping on orders of {formatPrice(brand.freeShippingThreshold)} or more. Orders below that show a sample charge of{" "}
                {formatPrice(brand.flatShipping)}. Dispatch time is confirmed on WhatsApp. This website does not take payment.
              </p>
            </section>
          </div>
        </div>
      </Container>
      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <h2 className="mb-8 font-serif text-[clamp(1.85rem,8vw,2.5rem)] text-espresso md:mb-10">More from the edit</h2>
          <ProductGrid products={related} />
        </Container>
      </section>
    </article>
  );
}
