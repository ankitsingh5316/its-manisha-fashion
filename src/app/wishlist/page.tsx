import type { Metadata } from "next";
import { WishlistContents } from "@/components/cart/WishlistContents";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces saved in this browser from the ITS MANISHA FASHION demo catalogue.",
};

export default function WishlistPage() {
  return (
    <>
      <PageHeader eyebrow="Saved" title="Wishlist" description="Saved pieces stay in this browser until you remove them." />
      <Container className="py-10 md:py-14">
        <div className="mx-auto max-w-3xl border border-line bg-cream">
          <WishlistContents />
        </div>
      </Container>
    </>
  );
}
