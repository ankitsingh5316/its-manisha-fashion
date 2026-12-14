import type { Metadata } from "next";
import { CartContents } from "@/components/cart/CartContents";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review pieces saved in your browser and enquire with ITS MANISHA FASHION on WhatsApp.",
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bag"
        title="Your bag"
        description="Quantities and the estimated total update in this browser. Payment is not taken on this website."
      />
      <Container className="py-10 md:py-14">
        <div className="mx-auto max-w-3xl border border-line bg-cream">
          <CartContents />
        </div>
      </Container>
    </>
  );
}
