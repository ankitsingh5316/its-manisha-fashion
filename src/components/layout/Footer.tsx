import Link from "next/link";
import { brand } from "@/config/brand";
import { categories } from "@/data/categories";
import { mainNav, supportNav } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { generalEnquiryMessage, whatsappHref } from "@/lib/whatsapp";

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="footer-acc group border-b border-white/10 md:border-0">
      <summary className="flex min-h-11 cursor-pointer items-center justify-between text-[11px] uppercase tracking-[0.22em] text-champagne md:pointer-events-none md:mb-4 md:min-h-0 md:cursor-default">
        {title}
        <span className="text-lg leading-none transition-transform duration-200 group-open:rotate-45 md:hidden" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="pb-4 md:pb-0">{children}</div>
    </details>
  );
}

const linkClass = "flex min-h-11 items-center text-sm text-ivory/80 transition-colors hover:text-ivory md:min-h-0 md:py-1.5";
const legalNav = supportNav.filter((item) => item.href !== "/contact");

function joinList(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function Footer() {
  const sampleNotes = [
    brand.phoneIsPlaceholder ? "phone" : "",
    brand.addressIsPlaceholder ? "address" : "",
    brand.whatsappIsPlaceholder ? "WhatsApp" : "",
  ].filter(Boolean);
  const hours = brand.hours.includes("replace in") ? "By appointment" : brand.hours;

  return (
    <footer className="footer-surface bg-espresso pb-24 text-ivory lg:pb-16">
      <Container className="grid gap-8 py-12 md:grid-cols-2 md:gap-x-12 md:gap-y-14 md:py-16 lg:grid-cols-12 lg:py-20">
        <div className="min-w-0 lg:col-span-4">
          <p className="font-serif text-[1.7rem] leading-none tracking-[0.16em]">{brand.wordmark}</p>
          <p className="mt-2 text-[10px] tracking-[0.42em] text-champagne">{brand.wordmarkSub}</p>
          <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-ivory">{brand.studioName}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            {brand.ownerRole} {brand.owner}, {brand.credential.toLowerCase()}. {brand.addressLines.join(", ")}.
          </p>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex min-h-11 w-full max-w-sm flex-col justify-center border border-champagne/50 px-4 py-3 text-champagne transition-colors hover:border-ivory hover:text-ivory sm:w-auto sm:min-w-56"
          >
            <span className="text-[11px] uppercase tracking-[0.16em]">Instagram</span>
            <span className="mt-1 break-all text-sm normal-case tracking-normal text-ivory">{brand.handle}</span>
          </a>
        </div>
        <div className="lg:col-span-2">
          <FooterGroup title="Visit">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterGroup>
        </div>
        <div className="lg:col-span-3">
          <FooterGroup title="Shop">
            <ul>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/shop?category=${category.slug}`} className={linkClass}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterGroup>
        </div>
        <div className="min-w-0 lg:col-span-3">
          <FooterGroup title="Studio">
            <ul>
              <li>
                <a href={`tel:${brand.phoneTel}`} className={`${linkClass} flex-wrap gap-x-2`}>
                  {brand.phoneDisplay}
                  {brand.phoneIsPlaceholder ? <span className="text-[10px] uppercase tracking-[0.14em] text-champagne">Sample</span> : null}
                </a>
              </li>
              <li>
                <a href={whatsappHref(generalEnquiryMessage())} target="_blank" rel="noopener noreferrer" className={`${linkClass} flex-wrap gap-x-2`}>
                  WhatsApp the studio
                  {brand.whatsappIsPlaceholder ? <span className="text-[10px] uppercase tracking-[0.14em] text-champagne">Sample</span> : null}
                </a>
              </li>
              {supportNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <address className="mt-4 text-sm not-italic leading-relaxed text-ivory/70">
              {brand.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              {hours ? <span className="mt-2 block text-ivory/55">{hours}</span> : null}
            </address>
            {sampleNotes.length ? (
              <p className="mt-4 text-xs leading-relaxed text-champagne/90">
                The {joinList(sampleNotes)} {sampleNotes.length === 1 ? "is a sample detail" : "are sample details"} until the studio replaces them.
              </p>
            ) : null}
          </FooterGroup>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs leading-relaxed text-ivory/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {brand.name}. Demo store.</p>
          <nav aria-label="Policies" className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-5">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} className="flex min-h-11 items-center text-ivory/75 transition-colors hover:text-ivory md:min-h-0">
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="max-w-xs md:text-right">Photographs are Unsplash stand-ins. Replace them with brand-owned images.</p>
        </Container>
      </div>
    </footer>
  );
}
