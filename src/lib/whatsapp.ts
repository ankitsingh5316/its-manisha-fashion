import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import type { ResolvedLine } from "@/lib/cart";

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${brand.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function productLink(slug: string) {
  const origin = typeof window !== "undefined" ? window.location.origin : brand.siteUrl;
  return `${origin}/product/${slug}`;
}

export function productEnquiryMessage(input: {
  name: string;
  slug: string;
  size: string;
  color: string;
  quantity: number;
}) {
  return [
    `Hello ${brand.name}, I would like to enquire about this piece:`,
    "",
    `Product: ${input.name}`,
    `Link: ${productLink(input.slug)}`,
    `Size: ${input.size}`,
    `Colour: ${input.color}`,
    `Quantity: ${input.quantity}`,
  ].join("\n");
}

export function cartEnquiryMessage(lines: ResolvedLine[], subtotal: number, shipping: number) {
  const itemLines = lines.map((line, index) => {
    return `${index + 1}. ${line.product.name} — Size ${line.item.size}, Colour ${line.item.color}, Qty ${line.item.quantity} — ${formatPrice(line.lineTotal)}\n${productLink(line.product.slug)}`;
  });
  return [
    `Hello ${brand.name}, I would like to enquire about these pieces:`,
    "",
    ...itemLines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    `Shipping estimate: ${shipping === 0 ? "Complimentary" : formatPrice(shipping)}`,
    `Estimated total: ${formatPrice(subtotal + shipping)}`,
    "",
    "This website does not take payment. Please confirm availability with the studio.",
  ].join("\n");
}

export function generalEnquiryMessage() {
  return `Hello ${brand.name}, I would like to know more about your current edit.`;
}
