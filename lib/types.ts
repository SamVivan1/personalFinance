export type TransactionType = "income" | "expense";

export type TransactionSource = "chat" | "image" | "pdf";

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  merchant: string;
  source: TransactionSource;
  raw_input: string;
  confidence_score: number;
};

export type Budget = {
  id: string;
  category: string;
  limit: number;
  spent: number;
  period: "monthly";
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  meta?: {
    transactions?: Transaction[];
    intent?: "parse" | "budget" | "query" | "correction";
    warning?: string;
  };
};
