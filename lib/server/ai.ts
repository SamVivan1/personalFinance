import { z } from "zod";
import { callGemini } from "@/lib/server/gemini";
import { detectCategory, detectMerchant, detectType, extractAmount, nowISO } from "@/lib/utils";

const TransactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.number(),
  category: z.string(),
  date: z.string(),
  merchant: z.string(),
  source: z.enum(["chat", "image", "pdf"]),
  raw_input: z.string(),
  confidence_score: z.number()
});

const ParseSchema = z.object({
  intent: z.enum(["parse", "budget", "query", "correction"]),
  transactions: z.array(TransactionSchema).optional(),
  reply: z.string().optional()
});

export type ParsedResult = z.infer<typeof ParseSchema>;

export async function parseWithGemini(input: string, today: string): Promise<ParsedResult> {
  const prompt = `Kamu adalah engine parser keuangan. Kembalikan JSON saja (tanpa markdown) dengan format:
{
  "intent": "parse",
  "transactions": [
    {
      "type": "income" | "expense",
      "amount": number,
      "category": string,
      "date": "ISO string",
      "merchant": string,
      "source": "chat",
      "raw_input": string,
      "confidence_score": number
    }
  ],
  "reply": "string"
}

Instruksi:
- Default currency IDR. Parsing angka seperti 25k=25000, 6.5jt=6500000.
- Jika input mengandung gaji/bonus/salary -> income, selain itu expense.
- Jika multiple transaksi dipisah koma.
- Jika kategori tidak jelas gunakan "Lainnya".
- Tanggal default sekarang: ${today}.
- Merchant deteksi sederhana dari teks.
- reply harus ramah, singkat.

Input pengguna: "${input}"
`;

  const result = await callGemini(prompt);
  const parsed = ParseSchema.safeParse(result);
  if (parsed.success) return parsed.data;

  return fallbackParse(input, today);
}

export function fallbackParse(input: string, today: string): ParsedResult {
  const chunks = input
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    intent: "parse",
    transactions: chunks.map((chunk) => ({
      type: detectType(chunk),
      amount: extractAmount(chunk),
      category: detectCategory(chunk),
      date: today,
      merchant: detectMerchant(chunk),
      source: "chat",
      raw_input: chunk,
      confidence_score: 0.7
    })),
    reply: "Oke, aku catat dulu ya."
  };
}
