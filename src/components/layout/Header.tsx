"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/config/brand";
import { mainNav } from "@/data/navigation";
import { useStore } from "@/context/StoreProvider";
import { BagIcon, HeartIcon, SearchIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const iconButton = "flex h-11 w-11 shrink-0 items-center justify-center text-espresso";

export function Header() {
  const pathname = usePathname();
  const { openSearch, openWishlist, openCart, openMobile, closeMobile, cartCount, wishlist, hydrated, mobileOpen } = useStore();

  return (
    <header className="border-b border-line bg-cream/95">
      <div className="mx-auto grid h-14 max-w-[1440px] grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-0.5 px-1.5 min-[390px]:h-16 min-[390px]:px-3 md:h-20 md:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center">
          <button
            type="button"
            className={`${iconButton} lg:hidden`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => (mobileOpen ? closeMobile() : openMobile())}
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={cn("absolute left-0 h-px w-5 bg-espresso transition-transform duration-300", mobileOpen ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 top-1.5 h-px w-5 bg-espresso transition-opacity duration-300", mobileOpen && "opacity-0")} />
              <span className={cn("absolute left-0 h-px w-5 bg-espresso transition-transform duration-300", mobileOpen ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
          <p className="hidden text-[11px] uppercase tracking-[0.28em] text-cocoa lg:block">Women&apos;s fashion</p>
        </div>
        <Link href="/" className="min-w-0 justify-self-center px-1 text-center text-espresso">
          <span className="block font-serif text-[12px] leading-none tracking-[0.14em] min-[400px]:hidden">MANISHA</span>
          <span className="hidden truncate font-serif text-[15px] leading-none tracking-[0.16em] min-[400px]:block sm:text-lg sm:tracking-[0.22em]">
            {brand.wordmark}
          </span>
          <span className="mt-1 block text-[8px] tracking-[0.28em] min-[390px]:tracking-[0.38em]">{brand.wordmarkSub}</span>
        </Link>
        <div className="flex items-center justify-end">
          <button type="button" className={iconButton} aria-label="Search the catalogue" onClick={openSearch}>
            <SearchIcon />
          </button>
          <button
            type="button"
            className={`relative ${iconButton}`}
            aria-label={hydrated && wishlist.length ? `Wishlist, ${wishlist.length} saved` : "Wishlist"}
            onClick={openWishlist}
          >
            <HeartIcon filled={hydrated && wishlist.length > 0} />
            {hydrated && wishlist.length > 0 ? (
              <span className="absolute right-1 top-1 min-w-4 bg-espresso px-1 text-center text-[9px] leading-4 text-ivory">
                {wishlist.length}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            className={`relative ${iconButton}`}
            aria-label={hydrated && cartCount ? `Shopping bag, ${cartCount} items` : "Shopping bag"}
            onClick={openCart}
          >
            <BagIcon />
            {hydrated && cartCount > 0 ? (
              <span className="absolute right-1 top-1 min-w-4 bg-espresso px-1 text-center text-[9px] leading-4 text-ivory">
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
      <nav className="mx-auto hidden max-w-[1440px] items-center justify-center gap-8 border-t border-line px-8 py-3 lg:flex" aria-label="Primary">
        {mainNav.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={active ? "text-[12px] uppercase tracking-[0.18em] text-espresso" : "text-[12px] uppercase tracking-[0.18em] text-cocoa transition-colors hover:text-espresso"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
