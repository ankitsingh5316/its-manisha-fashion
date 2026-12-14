import https from "node:https";
import { activationMessage } from "@/lib/form-notification";

function studioInbox() {
  return process.env.STUDIO_INBOX?.trim() ?? "";
}

function postJson(url: string, body: string, headers: Record<string, string>) {
  return new Promise<{ status: number; text: string }>((resolve, reject) => {
    const target = new URL(url);
    const request = https.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        path: `${target.pathname}${target.search}`,
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json,text/html",
          "Content-Length": Buffer.byteLength(body),
          "User-Agent": "Mozilla/5.0",
          ...headers,
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk: Buffer) => chunks.push(chunk));
        response.on("end", () => {
          resolve({ status: response.statusCode ?? 0, text: Buffer.concat(chunks).toString("utf8") });
        });
      },
    );
    request.setTimeout(8000, () => request.destroy(new Error("The studio inbox did not respond in time.")));
    request.on("error", reject);
    request.write(body);
    request.end();
  });
}

export async function deliverToInbox(body: object, pageUrl: string) {
  let page: URL;
  try {
    page = new URL(pageUrl);
  } catch {
    page = new URL("http://localhost:3000/contact");
  }

  const inbox = studioInbox();
  if (!inbox) {
    return { ok: false as const, message: "The studio could not accept this message. Please call or WhatsApp the studio." };
  }

  const endpoint = `https://formsubmit.co/${encodeURIComponent(inbox)}`;
  const payload = new URLSearchParams(body as Record<string, string>).toString();
  let message = "The studio could not accept this message. Please call or WhatsApp the studio.";

  for (let attempt = 0; attempt < 1; attempt += 1) {
    try {
      const response = await postJson(endpoint, payload, {
        Origin: page.origin,
        Referer: page.href,
      });
      let data: { success?: string | boolean; message?: string } = {};
      try {
        data = JSON.parse(response.text) as { success?: string | boolean; message?: string };
      } catch {
        data = {};
      }
      if (data.message) message = data.message;
      const accepted =
        (response.status >= 200 && response.status < 400 && !data.message) ||
        data.success === true ||
        data.success === "true";
      if (accepted) return { ok: true as const };
      if (response.status < 500 && response.status !== 0) break;
    } catch (error) {
      console.error("Inbox delivery failed", error);
    }
  }

  if (/activation/i.test(message)) console.error("FormSubmit activation is still pending for the studio inbox.");
  const safe = activationMessage(message).replace(/[^\s<>"]+@[^\s<>"]+/g, "the studio");
  return { ok: false as const, message: safe };
}
