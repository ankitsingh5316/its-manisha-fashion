import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { StudioBanner } from "@/components/home/StudioBanner";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { brand } from "@/config/brand";
import { generalEnquiryMessage, whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ITS MANISHA FASHION. Messages from the form are delivered to the studio inbox.",
};

const showSampleNote = brand.phoneIsPlaceholder || brand.addressIsPlaceholder || brand.whatsappIsPlaceholder;

async function ContactFormSlot({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const { sent } = await searchParams;
  return <ContactForm sent={sent === "1"} />;
}

export default function ContactPage({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Write to the studio"
        description="Ask about a piece, a size or a drape. The form sends your name, phone and message to the studio."
      />
      <StudioBanner />
      <Container className="grid gap-12 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <div>
          {showSampleNote ? (
            <aside className="border border-champagne bg-ivory px-5 py-4 text-sm leading-relaxed text-cocoa">
              Phone, studio address and WhatsApp are still sample details in src/config/brand.ts.
              {brand.whatsappIsPlaceholder ? ` ${brand.whatsappNumberNote}` : ""}
            </aside>
          ) : null}
          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Designer</dt>
              <dd className="mt-1 text-espresso">
                {brand.owner}
                <span className="mt-1 block text-cocoa">
                  {brand.ownerRole}. {brand.credential}.
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${brand.phoneTel}`} className="text-espresso">
                  {brand.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Studio</dt>
              <dd className="mt-1 text-espresso">
                {brand.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            {brand.hours ? (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Hours</dt>
                <dd className="mt-1 text-espresso">{brand.hours}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Instagram</dt>
              <dd className="mt-1">
                <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-espresso">
                  {brand.handle}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-cocoa">WhatsApp</dt>
              <dd className="mt-1">
                <a href={whatsappHref(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" className="text-espresso">
                  Message the studio
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <Suspense fallback={<ContactForm />}>
          <ContactFormSlot searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}
