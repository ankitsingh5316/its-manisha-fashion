"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const safeIndex = Math.min(active, Math.max(images.length - 1, 0));
  const current = images[safeIndex] ?? images[0];

  function scrollToIndex(index: number) {
    const scroller = scrollerRef.current;
    if (!scroller) {
      setActive(index);
      return;
    }
    scroller.scrollTo({ left: index * scroller.clientWidth, behavior: "smooth" });
    setActive(index);
  }

  return (
    <div className="min-w-0">
      <div className="md:hidden">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={(event) => {
            const scroller = event.currentTarget;
            const width = scroller.clientWidth || 1;
            const index = Math.min(images.length - 1, Math.max(0, Math.round(scroller.scrollLeft / width)));
            setActive((currentIndex) => (currentIndex === index ? currentIndex : index));
          }}
        >
          {images.map((src, index) => (
            <div key={`${src}-mobile-${index}`} className="relative aspect-[3/4] w-full shrink-0 snap-center bg-beige">
              <Image
                src={src}
                alt={`${name}, demo photograph ${index + 1} of ${images.length}.`}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {images.length > 1 ? (
          <div className="mt-3 flex justify-center gap-1" role="tablist" aria-label={`${name} photographs`}>
            {images.map((src, index) => (
              <button
                key={`${src}-dot-${index}`}
                type="button"
                role="tab"
                aria-selected={index === safeIndex}
                aria-label={`Show photograph ${index + 1} of ${name}`}
                className="flex h-11 w-7 items-center justify-center"
                onClick={() => scrollToIndex(index)}
              >
                <span className={cn("block h-1.5 rounded-full transition-all", index === safeIndex ? "w-5 bg-espresso" : "w-1.5 bg-line")} />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="hidden md:block">
        <div className="relative aspect-[3/4] bg-beige">
          {current ? (
            <Image
              src={current}
              alt={`${name}, demo photograph ${safeIndex + 1} of ${images.length}.`}
              fill
              priority={safeIndex === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          ) : null}
        </div>
        {images.length > 1 ? (
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              className="min-h-11 shrink-0 text-[11px] uppercase tracking-[0.16em] text-cocoa"
              onClick={() => setActive((index) => (index - 1 + images.length) % images.length)}
            >
              Previous
            </button>
            <ul className="grid min-w-0 flex-1 grid-cols-4 gap-3">
              {images.map((src, index) => (
                <li key={`${src}-${index}`}>
                  <button
                    type="button"
                    aria-label={`Show photograph ${index + 1} of ${name}`}
                    aria-current={index === safeIndex}
                    onClick={() => setActive(index)}
                    className={cn("relative aspect-[3/4] w-full bg-beige", index === safeIndex ? "outline outline-1 outline-offset-2 outline-espresso" : "opacity-70")}
                  >
                    <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="min-h-11 shrink-0 text-[11px] uppercase tracking-[0.16em] text-cocoa"
              onClick={() => setActive((index) => (index + 1) % images.length)}
            >
              Next
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
