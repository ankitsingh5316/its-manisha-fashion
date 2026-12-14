"use client";

import { useEffect, useRef, useState } from "react";
import { brand } from "@/config/brand";
import { useStore } from "@/context/StoreProvider";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/lib/styles";
import { productEnquiryMessage, whatsappHref } from "@/lib/whatsapp";
import type { Product } from "@/types/catalog";

export function ProductPurchase({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addToCart, openCart, toggleWishlist, isWishlisted } = useStore();
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [color, setColor] = useState(product.colors.length === 1 ? product.colors[0].name : "");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [showSticky, setShowSticky] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);
  const saved = isWishlisted(product.id);
  const soldOut = product.stock <= 0;

  useEffect(() => {
    if (compact) return;
    const node = actionsRef.current;
    if (!node) return;
    const media = window.matchMedia("(max-width: 1023px)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(media.matches && !entry.isIntersecting);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    const onChange = () => {
      if (!media.matches) setShowSticky(false);
    };
    media.addEventListener("change", onChange);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", onChange);
    };
  }, [compact]);

  useEffect(() => {
    if (compact) return;
    const media = window.matchMedia("(max-width: 1023px)");
    const apply = () => {
      document.body.style.paddingBottom = media.matches ? "calc(5.5rem + env(safe-area-inset-bottom))" : "";
    };
    apply();
    media.addEventListener("change", apply);
    return () => {
      media.removeEventListener("change", apply);
      document.body.style.paddingBottom = "";
    };
  }, [compact]);

  function requireSelection() {
    if (!size) {
      setError("Select a size to continue.");
      return false;
    }
    if (!color) {
      setError("Select a colour to continue.");
      return false;
    }
    setError("");
    return true;
  }

  function onAdd() {
    if (soldOut) return;
    if (!requireSelection()) return;
    const result = addToCart({ productId: product.id, size, color, quantity });
    if (!result.ok) {
      setError(result.message);
      return;
    }
    openCart();
  }

  function onEnquire() {
    if (!requireSelection()) return;
    window.open(
      whatsappHref(productEnquiryMessage({ name: product.name, slug: product.slug, size, color, quantity })),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div className={compact ? "mt-4" : "mt-8"}>
      <fieldset>
        <legend className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Size {size ? `· ${size}` : ""}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={size === option}
              onClick={() => {
                setSize(option);
                setError("");
              }}
              className={cn(
                "min-h-11 min-w-11 border px-3 text-sm tracking-wide",
                size === option ? "border-espresso bg-espresso text-ivory" : "border-line text-espresso hover:border-espresso",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Colour {color ? `· ${color}` : ""}</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {product.colors.map((swatch) => (
            <button
              key={swatch.name}
              type="button"
              aria-label={swatch.name}
              aria-pressed={color === swatch.name}
              onClick={() => {
                setColor(swatch.name);
                setError("");
              }}
              className={cn("h-11 w-11 border", color === swatch.name ? "border-espresso ring-1 ring-espresso ring-offset-2" : "border-line")}
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </div>
      </fieldset>
      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-cocoa">Quantity</p>
        <div className="mt-3 inline-flex border border-line" role="group" aria-label="Quantity">
          <button
            type="button"
            className="h-11 w-11"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={soldOut || quantity <= 1}
          >
            −
          </button>
          <input
            aria-label="Quantity"
            inputMode="numeric"
            className="h-11 w-12 border-x border-line bg-transparent text-center text-base outline-none"
            value={quantity}
            onChange={(event) => {
              const next = Number.parseInt(event.target.value, 10);
              if (Number.isNaN(next)) return;
              setQuantity(Math.min(Math.max(1, next), Math.max(product.stock, 1)));
            }}
            disabled={soldOut}
          />
          <button
            type="button"
            className="h-11 w-11"
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
            disabled={soldOut || quantity >= product.stock}
          >
            +
          </button>
        </div>
        <p className="mt-3 text-sm text-cocoa">{soldOut ? "Sold out in this demo catalogue." : product.stock <= 5 ? `Limited stock (${product.stock}).` : "In stock."}</p>
      </div>
      <p role="alert" className="mt-4 min-h-5 text-sm text-sale">
        {error}
      </p>
      <div ref={actionsRef} className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className={buttonClass("primary", "w-full sm:flex-1")} onClick={onAdd} disabled={soldOut}>
          Add to bag
        </button>
        <button type="button" className={buttonClass("secondary", "w-full sm:flex-1")} onClick={() => toggleWishlist(product.id)}>
          {saved ? "Saved" : "Save"}
        </button>
      </div>
      {!compact ? (
        <div
          className={cn(
            "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream/95 px-4 pt-3 backdrop-blur-md transition-transform duration-300 lg:hidden",
            showSticky ? "translate-y-0" : "pointer-events-none translate-y-full",
          )}
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          aria-hidden={!showSticky}
          inert={!showSticky}
        >
          {error ? <p className="mb-2 text-sm text-sale">{error}</p> : null}
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 truncate font-serif text-base text-espresso">{product.name}</p>
            <button type="button" className={buttonClass("primary", "shrink-0 px-5")} onClick={onAdd} disabled={soldOut}>
              Add to bag
            </button>
          </div>
        </div>
      ) : null}
      <button type="button" className="mt-4 text-[11px] uppercase tracking-[0.18em] text-espresso underline-offset-4 hover:underline" onClick={onEnquire}>
        Enquire on WhatsApp
      </button>
      {brand.whatsappIsPlaceholder ? (
        <p className="mt-2 text-xs leading-relaxed text-muted">WhatsApp uses a placeholder number. Replace it in src/config/brand.ts.</p>
      ) : null}
    </div>
  );
}
