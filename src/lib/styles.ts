import { cn } from "@/lib/cn";

export function buttonClass(variant: "primary" | "secondary" = "primary", className?: string) {
  return cn(
    "inline-flex h-12 items-center justify-center px-7 text-center text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-40",
    variant === "primary"
      ? "bg-espresso text-ivory hover:bg-cocoa"
      : "border border-espresso bg-transparent text-espresso hover:bg-espresso hover:text-ivory",
    className,
  );
}

export const fieldClass =
  "w-full min-w-0 border border-line bg-cream px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted focus:border-espresso md:text-sm";
