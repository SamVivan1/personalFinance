export const CATEGORY_DEFAULTS = [
  "Makanan",
  "Transport",
  "Hiburan",
  "Belanja",
  "Tagihan",
  "Gaji",
  "Lainnya"
];

export const CATEGORY_RULES: Record<string, string> = {
  kopi: "Makanan",
  cafe: "Makanan",
  makan: "Makanan",
  sarapan: "Makanan",
  makanam: "Makanan",
  bensin: "Transport",
  parkir: "Transport",
  grab: "Transport",
  gojek: "Transport",
  netflix: "Hiburan",
  spotify: "Hiburan",
  listrik: "Tagihan",
  token: "Tagihan",
  pulsa: "Tagihan",
  gaji: "Gaji",
  salary: "Gaji",
  bonus: "Gaji"
};

export function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function nowISO() {
  return new Date().toISOString();
}

export function normalizeText(text: string) {
  return text.toLowerCase().trim();
}

export function detectCategory(input: string) {
  const lower = normalizeText(input);
  const match = Object.keys(CATEGORY_RULES).find((key) => lower.includes(key));
  return match ? CATEGORY_RULES[match] : "Lainnya";
}

export function detectType(input: string) {
  const lower = normalizeText(input);
  if (lower.includes("gaji") || lower.includes("salary") || lower.includes("bonus")) {
    return "income";
  }
  if (lower.includes("refund") || lower.includes("reimb") || lower.includes("cashback")) {
    return "income";
  }
  return "expense";
}

export function extractAmount(input: string) {
  const cleaned = normalizeText(input)
    .replace(/rp|idr/g, "")
    .replace(/\./g, "")
    .replace(/\s+/g, " ");

  const match = cleaned.match(/(\d+[\d,.]*)(\s?jt|\s?juta|\s?k|\s?rb)?/i);
  if (!match) return 0;

  const raw = match[1].replace(/,/g, ".");
  let value = Number(raw);
  const unit = match[2]?.trim();

  if (unit?.startsWith("jt") || unit?.startsWith("juta")) {
    value *= 1_000_000;
  } else if (unit?.startsWith("k") || unit?.startsWith("rb")) {
    value *= 1_000;
  }

  return Math.round(value);
}

export function detectMerchant(input: string) {
  const lower = normalizeText(input);
  if (lower.includes("kopi")) return "Kedai Kopi";
  if (lower.includes("bensin")) return "SPBU";
  if (lower.includes("gaji")) return "Perusahaan";
  if (lower.includes("netflix")) return "Netflix";
  return "Umum";
}

export function summarizeDay(transactions: { amount: number; type: string }[]) {
  return transactions.reduce((total, item) => {
    return item.type === "expense" ? total + item.amount : total - item.amount;
  }, 0);
}
