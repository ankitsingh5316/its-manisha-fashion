import { NextResponse } from "next/server";
import { inboxTime, notificationBody } from "@/lib/form-notification";
import { deliverToInbox } from "@/lib/inbox";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type EnquiryBody = {
  kind?: string;
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  company?: string;
};

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function pageUrlFrom(request: Request) {
  const referer = request.headers.get("referer");
  if (referer) return referer;
  const origin = request.headers.get("origin");
  if (origin) return `${origin}/contact`;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "https";
  if (host) return `${proto}://${host}/contact`;
  return "http://localhost:3000/contact";
}

export async function POST(request: Request) {
  let body: EnquiryBody;
  try {
    body = (await request.json()) as EnquiryBody;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (text(body.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const kind = body.kind;
  const email = text(body.email, 200);

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  const pageUrl = pageUrlFrom(request);
  const when = inboxTime();

  if (kind === "newsletter") {
    const result = await deliverToInbox(notificationBody({ kind: "newsletter", email }, pageUrl, when), pageUrl);
    if (!result.ok) return NextResponse.json({ message: result.message }, { status: 502 });
    return NextResponse.json({ ok: true });
  }

  if (kind !== "contact") {
    return NextResponse.json({ message: "Unknown form." }, { status: 400 });
  }

  const name = text(body.name, 120);
  const phone = text(body.phone, 40);
  const message = text(body.message, 4000);

  if (!name) return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
  if (message.length < 10) {
    return NextResponse.json({ message: "Please write a message of at least 10 characters." }, { status: 400 });
  }

  const result = await deliverToInbox(
    notificationBody({ kind: "contact", name, email, phone, message }, pageUrl, when),
    pageUrl,
  );

  if (!result.ok) return NextResponse.json({ message: result.message }, { status: 502 });
  return NextResponse.json({ ok: true });
}
