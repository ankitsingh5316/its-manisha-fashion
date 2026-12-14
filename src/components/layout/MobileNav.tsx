"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { brand } from "@/config/brand";
import { mainNav } from "@/data/navigation";
import { useStore } from "@/context/StoreProvider";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const { mobileOpen, closeMobile, openSearch } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, closeMobile]);

  return (
    <div
      id="mobile-navigation"
      className={cn(
        "fixed inset-0 z-50 flex flex-col bg-cream transition-transform duration-300 ease-out lg:hidden",
        mobileOpen ? "translate-x-0" : "pointer-events-none translate-x-full",
      )}
      role="dialog"
      aria-modal={mobileOpen || undefined}
      aria-hidden={!mobileOpen}
      aria-label="Menu"
      inert={!mobileOpen}
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <p className="font-serif text-lg tracking-[0.14em]">{brand.wordmark}</p>
        <button ref={closeRef} type="button" className="flex h-11 w-11 items-center justify-center" aria-label="Close menu" onClick={closeMobile}>
          <CloseIcon />
        </button>
      </div>
      <nav className="flex flex-1 flex-col overflow-y-auto px-5 py-6" aria-label="Mobile">
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeMobile}
            className="flex min-h-14 items-center border-b border-line font-serif text-[2rem] leading-none text-espresso"
          >
            {item.label}
          </Link>
        ))}
        <div className="mt-6 flex flex-col gap-1">
          <Link href="/wishlist" onClick={closeMobile} className="flex min-h-11 items-center text-[11px] uppercase tracking-[0.18em] text-cocoa">
            Wishlist
          </Link>
          <Link href="/cart" onClick={closeMobile} className="flex min-h-11 items-center text-[11px] uppercase tracking-[0.18em] text-cocoa">
            Shopping bag
          </Link>
          <button
            type="button"
            className="flex min-h-11 items-center text-left text-[11px] uppercase tracking-[0.18em] text-cocoa"
            onClick={() => {
              closeMobile();
              openSearch();
            }}
          >
            Search
          </button>
          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center text-[11px] uppercase tracking-[0.18em] text-cocoa"
          >
            {brand.handle}
          </a>
        </div>
      </nav>
    </div>
  );
}
