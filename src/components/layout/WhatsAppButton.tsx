"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand } from "@/config/brand";
import { useStore } from "@/context/StoreProvider";
import { cn } from "@/lib/cn";
import { generalEnquiryMessage, whatsappHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

export function WhatsAppButton() {
  const pathname = usePathname();
  const { cartOpen, wishlistOpen, searchOpen, mobileOpen, quickViewSlug } = useStore();
  const [revealed, setRevealed] = useState(false);
  const abovePurchaseBar = pathname.startsWith("/product/");

  useEffect(() => {
    const onScroll = () => setRevealed(window.scrollY > 180);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (cartOpen || wishlistOpen || searchOpen || mobileOpen || quickViewSlug) return null;

  const label = brand.whatsappIsPlaceholder
    ? "WhatsApp the studio. The number is a placeholder until it is updated in brand settings."
    : "WhatsApp the studio";

  return (
    <a
      href={whatsappHref(generalEnquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={brand.whatsappIsPlaceholder ? brand.whatsappNumberNote : "WhatsApp the studio"}
      className={cn(
        "fixed left-4 z-30 flex h-12 w-12 items-center justify-center bg-[#1F4D38] text-ivory shadow-[0_8px_24px_rgba(28,20,16,0.16)] transition-opacity duration-300 hover:bg-[#17392A] lg:bottom-5 lg:left-auto lg:right-5",
        !revealed && "max-lg:pointer-events-none max-lg:opacity-0",
        abovePurchaseBar ? "bottom-[calc(5.75rem+env(safe-area-inset-bottom))]" : "bottom-[max(1.25rem,env(safe-area-inset-bottom))]",
      )}
    >
      <WhatsAppIcon />
    </a>
  );
}
