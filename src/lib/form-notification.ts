export type EnquiryPayload =
  | { kind: "contact"; name: string; email: string; phone: string; message: string; company?: string }
  | { kind: "newsletter"; email: string; company?: string };

export function notificationBody(input: EnquiryPayload, pageUrl: string, submitted: string) {
  if (input.kind === "newsletter") {
    return {
      _subject: `Newsletter signup — ${input.email}`,
      _template: "table",
      _captcha: "false",
      _replyto: input.email,
      name: "Newsletter signup",
      email: input.email,
      message: `${input.email} asked to hear from the studio.`,
      submitted,
      page: pageUrl,
    };
  }

  const phone = input.phone.trim();
  return {
    _subject: phone ? `New contact from ${input.name} — ${phone}` : `New contact from ${input.name}`,
    _template: "table",
    _captcha: "false",
    _replyto: input.email,
    name: input.name,
    email: input.email,
    phone: phone || "Not provided",
    message: input.message,
    submitted,
    page: pageUrl,
  };
}

export function inboxTime(date = new Date()) {
  return `${new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date)} IST`;
}

export function activationMessage(message: string) {
  if (!/activation/i.test(message)) return message;
  return "The studio inbox still needs a one-time confirmation. Please try again shortly.";
}
