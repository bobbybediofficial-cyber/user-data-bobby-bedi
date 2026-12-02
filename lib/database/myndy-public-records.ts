export interface MyndyPublicDatabaseRecord {
  publicId: string;
  status: string;
  productName: string;
  plan: string;
  items: string;
  currency: string;
  amount: number | null;
  subtotal: number | null;
  discountAmount: number | null;
  finalAmount: number | null;
  createdAt: string | null;
  paymentDate: string | null;
}

function text(value: unknown, fallback = "—") {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function number(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function mongoDate(value: unknown) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return null;
  const date = (value as Record<string, unknown>)["$date"];
  return typeof date === "string" ? date : null;
}

function itemSummary(value: unknown) {
  if (!Array.isArray(value)) return "";
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return "";
      const entry = item as Record<string, unknown>;
      const name = text(entry.name, "Item");
      const quantity = number(entry.quantity);
      return quantity === null ? name : `${name} × ${quantity}`;
    })
    .filter(Boolean)
    .join(", ");
}

export function toMyndyPublicDatabaseRecords(value: unknown): MyndyPublicDatabaseRecord[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((record): record is Record<string, unknown> => Boolean(record) && typeof record === "object")
    .map((record, index) => ({
      publicId: `myndy-record-${index + 1}`,
      status: text(record.status),
      productName: text(record.productName),
      plan: text(record.plan),
      items: itemSummary(record.items),
      currency: text(record.currency, "usd"),
      amount: number(record.amount),
      subtotal: number(record.subtotal),
      discountAmount: number(record.discountAmount),
      finalAmount: number(record.finalAmount) ?? number(record.amount),
      createdAt: mongoDate(record.createdAt),
      paymentDate: mongoDate(record.paymentDate),
    }));
}
