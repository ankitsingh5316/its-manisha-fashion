import { Container } from "@/components/ui/Container";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="border-t border-line bg-ivory py-16 md:py-24">
      <Container>
        <p className="text-[11px] uppercase tracking-[0.28em] text-cocoa">Words</p>
        <h2 className="mt-3 font-serif text-[clamp(1.85rem,8vw,3rem)] text-espresso md:text-5xl">Sample testimonials</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cocoa">
          These cards are layout previews. They are not verified reviews, and they should be replaced when real customers have written them.
        </p>
        <ul className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          {testimonials.map((item) => (
            <li key={item.id} className="w-[min(85vw,320px)] shrink-0 snap-center md:w-auto">
              <blockquote className="flex h-full flex-col border border-line bg-cream p-5 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.18em] text-cocoa">{item.context}</p>
                <p className="mt-5 font-serif text-xl leading-snug text-espresso min-[390px]:text-2xl">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-6 text-sm text-cocoa">{item.attribution}</footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
