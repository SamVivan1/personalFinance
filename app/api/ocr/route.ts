import { NextResponse } from "next/server";
import { runOcr } from "@/lib/server/ocr";
import { prisma } from "@/lib/server/db";
import { detectCategory, detectMerchant, detectType } from "@/lib/utils";

export async function POST(request: Request) {
  const formData = await request.formData();
  const files = formData.getAll("files");

  const results = await Promise.all(
    files.map(async (file) => {
      if (!(file instanceof File)) {
        return { text: "", total: undefined };
      }
      const buffer = Buffer.from(await file.arrayBuffer());
      return runOcr(buffer);
    })
  );

  const created = await Promise.all(
    results.map((result, index) => {
      const source = files[index] instanceof File && String((files[index] as File).name).toLowerCase().endsWith(".pdf")
        ? "pdf"
        : "image";
      const amount = result.total ?? 0;
      const merchant = result.merchant ?? detectMerchant(result.text);
      const category = detectCategory(result.text);
      const type = detectType(result.text);
      return prisma.transaction.create({
        data: {
          type,
          amount: Math.round(amount),
          category,
          date: new Date(result.date ?? new Date().toISOString()),
          merchant,
          source,
          rawInput: result.text,
          confidenceScore: amount ? 0.78 : 0.5
        }
      });
    })
  );

  return NextResponse.json({
    results,
    transactions: created
  });
}
