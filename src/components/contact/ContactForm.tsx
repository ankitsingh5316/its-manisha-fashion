"use client";

import { useState } from "react";
import { submitEnquiry } from "@/lib/submit-enquiry";
import { buttonClass, fieldClass } from "@/lib/styles";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ sent = false }: { sent?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(sent);
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem("Name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("Phone") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("Message") as HTMLTextAreaElement).value.trim();
    const company = (form.elements.namedItem("_honey") as HTMLInputElement).value;
    const next: Record<string, string> = {};
    if (!name) next.name = "Please enter your name.";
    if (!emailPattern.test(email)) next.email = "Enter a valid email address.";
    if (message.length < 10) next.message = "Please write a message of at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      setSuccess(false);
      return;
    }

    setPending(true);
    setFormError("");
    setSuccess(false);
    const result = await submitEnquiry({ kind: "contact", name, email, phone, message, company });
    setPending(false);
    if (!result.ok) {
      setFormError(result.message);
      return;
    }
    setSuccess(true);
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5">
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0" />
      <div>
        <label htmlFor="contact-name" className="text-[11px] uppercase tracking-[0.16em] text-cocoa">
          Name
        </label>
        <input id="contact-name" name="Name" required className={`${fieldClass} mt-2`} aria-invalid={Boolean(errors.name)} autoComplete="name" />
        {errors.name ? <p className="mt-2 text-sm text-sale">{errors.name}</p> : null}
      </div>
      <div>
        <label htmlFor="contact-email" className="text-[11px] uppercase tracking-[0.16em] text-cocoa">
          Email
        </label>
        <input id="contact-email" name="email" type="email" required className={`${fieldClass} mt-2`} aria-invalid={Boolean(errors.email)} autoComplete="email" />
        {errors.email ? <p className="mt-2 text-sm text-sale">{errors.email}</p> : null}
      </div>
      <div>
        <label htmlFor="contact-phone" className="text-[11px] uppercase tracking-[0.16em] text-cocoa">
          Phone <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <input id="contact-phone" name="Phone" type="tel" className={`${fieldClass} mt-2`} autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-[11px] uppercase tracking-[0.16em] text-cocoa">
          Message
        </label>
        <textarea id="contact-message" name="Message" required minLength={10} rows={6} className={`${fieldClass} mt-2`} aria-invalid={Boolean(errors.message)} />
        {errors.message ? <p className="mt-2 text-sm text-sale">{errors.message}</p> : null}
      </div>
      <button type="submit" className={buttonClass("primary", "w-full sm:w-auto")} disabled={pending}>
        {pending ? "Sending" : "Send message"}
      </button>
      {formError ? <p role="alert" className="text-sm leading-relaxed text-sale">{formError}</p> : null}
      {success ? (
        <p role="status" className="text-sm leading-relaxed text-espresso">
          Sent. The studio has your name, phone and message.
        </p>
      ) : null}
    </form>
  );
}
