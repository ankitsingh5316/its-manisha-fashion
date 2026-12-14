"use client";

import { useState } from "react";
import { brand } from "@/config/brand";
import { buttonClass, fieldClass } from "@/lib/styles";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter({ sent = false }: { sent?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(sent);
  const inbox = process.env.NEXT_PUBLIC_STUDIO_INBOX?.trim();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    const value = email.trim();
    if (!emailPattern.test(value) || !inbox) {
      event.preventDefault();
      setSuccess(false);
      setError(inbox ? "Enter a valid email address." : "Please call or WhatsApp the studio.");
    }
  }

  return (
    <section id="letter" className="bg-blush">
      <div className="mx-auto max-w-2xl px-4 py-14 text-center min-[390px]:px-5 md:py-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa min-[390px]:tracking-[0.28em]">The letter</p>
        <h2 className="mt-3 font-serif text-[clamp(1.85rem,8vw,3rem)] text-espresso md:text-5xl">Notes from the studio</h2>
        <p className="mt-4 text-sm leading-relaxed text-cocoa">Leave your email and the studio will receive it.</p>
        <form
          action={inbox ? `https://formsubmit.co/${encodeURIComponent(inbox)}` : undefined}
          method="POST"
          onSubmit={onSubmit}
          noValidate
          className="relative mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <input type="hidden" name="_subject" value="Newsletter signup" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={`${brand.siteUrl}/?newsletter=1`} />
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0" />
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "newsletter-error" : success ? "newsletter-success" : undefined}
            className={`${fieldClass} bg-ivory sm:flex-1`}
          />
          <button type="submit" className={buttonClass("primary", "w-full sm:w-auto")}>
            Subscribe
          </button>
        </form>
        {error ? (
          <p id="newsletter-error" role="alert" className="mt-3 text-sm text-sale">
            {error}
          </p>
        ) : null}
        {success ? (
          <p id="newsletter-success" role="status" className="mt-3 text-sm text-espresso">
            Sent. The studio has this email address.
          </p>
        ) : null}
      </div>
    </section>
  );
}
