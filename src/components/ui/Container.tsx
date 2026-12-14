import { cn } from "@/lib/cn";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full min-w-0 max-w-[1440px] px-4 min-[390px]:px-5 md:px-10", className)}>{children}</div>;
}
