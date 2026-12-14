import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="border-b border-line bg-ivory">
      <Container className="py-10 md:py-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa min-[390px]:tracking-[0.28em]">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,9vw,3.75rem)] leading-[1.05] text-espresso md:text-6xl">{title}</h1>
        {description ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-cocoa">{description}</p> : null}
      </Container>
    </header>
  );
}
