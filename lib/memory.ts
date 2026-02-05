import { Transaction } from "@/lib/types";

const merchantMemory = new Map<string, string>();
const categoryMemory = new Map<string, string>();

export function learnFromTransaction(tx: Transaction) {
  if (tx.merchant) {
    merchantMemory.set(tx.merchant.toLowerCase(), tx.category);
  }
  categoryMemory.set("last", tx.category);
}

export function suggestCategoryFromMerchant(merchant: string) {
  return merchantMemory.get(merchant.toLowerCase());
}

export function getLastCategory() {
  return categoryMemory.get("last");
}
