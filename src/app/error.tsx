"use client";

import { buttonClass } from "@/lib/styles";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-start justify-center px-4 py-16 min-[390px]:px-5">
      <h1 className="font-serif text-[clamp(2.1rem,9vw,3rem)] leading-tight text-espresso">Something went wrong</h1>
      <p className="mt-4 text-sm leading-relaxed text-cocoa">The page could not be shown. You can try again.</p>
      <button type="button" onClick={reset} className={buttonClass("primary", "mt-8 w-full sm:w-auto")}>
        Try again
      </button>
    </div>
  );
}
