import Link from "next/link";
import { buttonClass } from "@/lib/styles";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-start justify-center px-4 py-16 min-[390px]:px-5">
      <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa">404</p>
      <h1 className="mt-3 font-serif text-[clamp(2.1rem,9vw,3rem)] leading-tight text-espresso">This page has left the edit</h1>
      <p className="mt-4 text-sm leading-relaxed text-cocoa">The link may be old, or the piece is not in the demo catalogue.</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href="/" className={buttonClass("primary", "w-full sm:w-auto")}>
          Home
        </Link>
        <Link href="/shop" className={buttonClass("secondary", "w-full sm:w-auto")}>
          Shop
        </Link>
      </div>
    </div>
  );
}
