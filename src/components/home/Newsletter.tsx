"use client";

import { useState } from "react";
import { submitEnquiry } from "@/lib/submit-enquiry";
import { buttonClass, fieldClass } from "@/lib/styles";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Newsletter({ sent = false }: { sent?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(sent);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!emailPattern.test(value)) {
      setSuccess(false);
      setError("Enter a valid email address.");
      return;
    }
    setPending(true);
    setError("");
    setSuccess(false);
    const result = await submitEnquiry({ kind: "newsletter", email: value });
    setPending(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setSuccess(true);
    setEmail("");
  }

  return (
    <section id="letter" className="bg-blush">
      <div className="mx-auto max-w-2xl px-4 py-14 text-center min-[390px]:px-5 md:py-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa min-[390px]:tracking-[0.28em]">The letter</p>
        <h2 className="mt-3 font-serif text-[clamp(1.85rem,8vw,3rem)] text-espresso md:text-5xl">Notes from the studio</h2>
        <p className="mt-4 text-sm leading-relaxed text-cocoa">Leave your email and the studio will receive it.</p>
        <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-3 sm:flex-row">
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
          <button type="submit" className={buttonClass("primary", "w-full sm:w-auto")} disabled={pending}>
            {pending ? "Sending" : "Subscribe"}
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
