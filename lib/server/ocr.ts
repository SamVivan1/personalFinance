import { createWorker } from "tesseract.js";

export type OCRPayload = {
  text: string;
  total?: number;
  merchant?: string;
  date?: string;
};

const TOTAL_REGEX = /(total|jumlah|grand total)\s*[:\-]?\s*([\d.,]+)/i;

export async function runOcr(buffer: Buffer): Promise<OCRPayload> {
  if (process.env.OCR_DISABLED === "true") {
    return { text: "", total: undefined };
  }

  const worker = await createWorker("ind");
  try {
    const { data } = await worker.recognize(buffer);
    const text = data.text || "";

    const totalMatch = text.match(TOTAL_REGEX);
    const total = totalMatch ? Number(totalMatch[2].replace(/\./g, "").replace(/,/g, ".")) : undefined;

    return {
      text,
      total,
      merchant: "Merchant",
      date: new Date().toISOString()
    };
  } finally {
    await worker.terminate();
  }
}
