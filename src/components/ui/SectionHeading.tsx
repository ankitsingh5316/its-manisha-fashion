import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = "View all",
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6 md:mb-14">
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa min-[390px]:tracking-[0.28em]">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-[clamp(1.85rem,8vw,3rem)] leading-none text-espresso md:text-5xl">{title}</h2>
      </div>
      {href ? (
        <Link href={href} className="inline-flex min-h-11 shrink-0 items-center border-b border-espresso text-[11px] uppercase tracking-[0.16em] text-espresso">
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
