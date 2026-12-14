import type { Metadata } from "next";
import { LegalDocument } from "@/components/layout/LegalDocument";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Sample shipping and returns note for the ITS MANISHA FASHION demo store.",
};

export default function ShippingPage() {
  return (
    <LegalDocument title="Shipping & returns">
      <p>The figures below match the bag on this demo site. Replace them with the studio&apos;s real policy before taking enquiries as orders.</p>
      <h2>Shipping</h2>
      <ul>
        <li>Orders of {formatPrice(brand.freeShippingThreshold)} or more show complimentary shipping.</li>
        <li>Orders below that show a sample shipping charge of {formatPrice(brand.flatShipping)}.</li>
        <li>Dispatch time is not automatic. The studio confirms it on WhatsApp.</li>
        <li>This website does not generate tracking numbers or take payment.</li>
      </ul>
      <h2>Returns</h2>
      <p>
        Sample window: unworn pieces with tags may be discussed for return within 7 days of delivery. This is placeholder wording. Start that conversation on WhatsApp once the studio number in src/config/brand.ts is real. No return address is published yet, because the studio address on the contact page is also a placeholder.
      </p>
    </LegalDocument>
  );
}
