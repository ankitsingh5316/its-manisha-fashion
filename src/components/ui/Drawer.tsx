"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export function Drawer({
  open,
  title,
  onClose,
  children,
  side = "right",
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right" | "bottom";
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isBottom = side === "bottom";

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div className={cn("fixed inset-0 z-50", open ? "" : "pointer-events-none")} aria-hidden={!open}>
      <button
        type="button"
        className={cn("absolute inset-0 bg-espresso/40 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
        aria-label="Close panel"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        inert={!open}
        className={cn(
          "absolute flex flex-col bg-cream transition-transform duration-300",
          isBottom
            ? "inset-x-0 bottom-0 max-h-[min(86dvh,720px)] w-full rounded-t-2xl shadow-[0_-16px_40px_rgba(28,20,16,0.08)]"
            : cn("top-0 h-full w-full shadow-[-16px_0_40px_rgba(28,20,16,0.08)] sm:max-w-md", side === "right" ? "right-0" : "left-0"),
          isBottom ? (open ? "translate-y-0" : "translate-y-full") : open ? "translate-x-0" : side === "right" ? "translate-x-full" : "-translate-x-full",
        )}
        style={
          isBottom
            ? { paddingBottom: "env(safe-area-inset-bottom)" }
            : { paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }
        }
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3 min-[390px]:px-5">
          <h2 className="font-serif text-2xl text-espresso">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center text-espresso"
            aria-label={`Close ${title}`}
          >
            <CloseIcon />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
