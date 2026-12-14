import type { Metadata } from "next";
import { LegalDocument } from "@/components/layout/LegalDocument";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Sample terms for the ITS MANISHA FASHION demo store.",
};

export default function TermsPage() {
  return (
    <LegalDocument title="Terms & conditions">
      <p>
        This website is a demonstration boutique for ITS MANISHA FASHION. Product names, prices, measurements and photographs are placeholders until the studio replaces them.
      </p>
      <h2>Enquiries, not orders</h2>
      <p>
        Adding a piece to the bag does not reserve it and does not create an order. There is no online payment. A WhatsApp message is a conversation with the studio, and availability is confirmed there.
      </p>
      <h2>Catalogue</h2>
      <p>
        Colours on screen can differ from cloth. Sizes in the demo are sample labels. The studio should publish its own measurements before selling.
      </p>
      <h2>Use of the site</h2>
      <p>
        Please use the site for genuine enquiries. The brand name and any future brand photography belong to the studio. Demo photographs are Unsplash stand-ins and should be replaced before launch.
      </p>
    </LegalDocument>
  );
}
