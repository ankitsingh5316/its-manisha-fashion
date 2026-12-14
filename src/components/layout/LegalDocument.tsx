import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";

export function LegalDocument({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader
        eyebrow="Sample policy"
        title={title}
        description="Sample text for the boutique to review with its own advisor before launch. It is not legal advice."
      />
      <Container className="py-14">
        <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed text-cocoa [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-espresso [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </Container>
    </>
  );
}
