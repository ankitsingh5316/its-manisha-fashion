import type { EnquiryPayload } from "@/lib/form-notification";

export async function submitEnquiry(payload: EnquiryPayload) {
  if (payload.company?.trim()) return { ok: true as const };

  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => null)) as { message?: string } | null;
    if (!response.ok) {
      return { ok: false as const, message: data?.message || "Could not send your details. Please call or WhatsApp the studio." };
    }
    return { ok: true as const };
  } catch {
    return { ok: false as const, message: "Could not send your details. Please call or WhatsApp the studio." };
  }
}
