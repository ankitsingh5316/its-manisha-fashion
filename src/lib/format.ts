export function formatPrice(value: number): string {
  const amount = Math.round(value);
  const sign = amount < 0 ? "-" : "";
  const digits = Math.abs(amount).toString();
  if (digits.length <= 3) return `${sign}₹${digits}`;
  const head = digits.slice(0, -3);
  const tail = digits.slice(-3);
  const grouped = head.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${sign}₹${grouped},${tail}`;
}
