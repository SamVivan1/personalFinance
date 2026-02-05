import { Budget, Transaction } from "@/lib/types";

export const mockTransactions: Transaction[] = [
  {
    id: "tx_1",
    type: "expense",
    amount: 25000,
    category: "Makanan",
    date: new Date().toISOString(),
    merchant: "Kedai Kopi",
    source: "chat",
    raw_input: "kopi 25k",
    confidence_score: 0.9
  },
  {
    id: "tx_2",
    type: "expense",
    amount: 80000,
    category: "Transport",
    date: new Date().toISOString(),
    merchant: "SPBU",
    source: "image",
    raw_input: "bensin 80k",
    confidence_score: 0.82
  },
  {
    id: "tx_3",
    type: "income",
    amount: 6500000,
    category: "Gaji",
    date: new Date().toISOString(),
    merchant: "Perusahaan",
    source: "chat",
    raw_input: "gaji januari 6.5jt",
    confidence_score: 0.92
  }
];

export const mockBudgets: Budget[] = [
  {
    id: "budget_1",
    category: "Makanan",
    limit: 1500000,
    spent: 780000,
    period: "monthly"
  },
  {
    id: "budget_2",
    category: "Hiburan",
    limit: 300000,
    spent: 240000,
    period: "monthly"
  }
];
