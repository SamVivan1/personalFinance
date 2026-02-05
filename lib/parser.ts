import { detectCategory, detectMerchant, detectType, extractAmount, nowISO } from "@/lib/utils";
import { Transaction } from "@/lib/types";

let counter = 1;

export function parseInput(raw: string): Transaction[] {
  const chunks = raw.split(",").map((item) => item.trim()).filter(Boolean);
  return chunks.map((chunk) => {
    const amount = extractAmount(chunk);
    const type = detectType(chunk);
    const category = detectCategory(chunk);
    const merchant = detectMerchant(chunk);

    return {
      id: `tx_${Date.now()}_${counter++}`,
      type,
      amount: amount || 0,
      category,
      date: nowISO(),
      merchant,
      source: "chat",
      raw_input: chunk,
      confidence_score: amount ? 0.86 : 0.45
    };
  });
}

export function applyCorrection(transactions: Transaction[], correction: string) {
  const lower = correction.toLowerCase();
  if (lower.includes("hapus transaksi terakhir")) {
    return transactions.slice(0, -1);
  }

  if (lower.includes("undo")) {
    return transactions.slice(0, -1);
  }

  const amount = extractAmount(correction);
  if (amount > 0) {
    const last = transactions[transactions.length - 1];
    if (last) {
      last.amount = amount;
      last.confidence_score = 0.9;
    }
  }

  return [...transactions];
}
