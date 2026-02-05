import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";
import { parseWithGemini, fallbackParse } from "@/lib/server/ai";
import { applyBudgetInput } from "@/lib/budget";
import { extractAmount } from "@/lib/utils";
import { getLastCategory, getMerchantCategory, setLastCategory, setMerchantCategory } from "@/lib/server/memory";
import { getBudgetStatus } from "@/lib/budget";

function detectIntent(input: string) {
  const lower = input.toLowerCase();
  if (lower.includes("budget") || lower.includes("limit")) return "budget";
  if (lower.includes("hapus") || lower.includes("undo") || lower.includes("harusnya")) return "correction";
  if (lower.includes("berapa") || lower.includes("paling") || lower.includes("bandingin")) return "query";
  return "parse";
}

export async function POST(request: Request) {
  const body = await request.json();
  const message = String(body?.message ?? "").trim();
  const intent = detectIntent(message);
  const now = new Date().toISOString();

  if (!message) {
    return NextResponse.json({ reply: "Tulis dulu ya, aku siap bantu." });
  }

  if (intent === "budget") {
    const budgets = await prisma.budget.findMany();
    const updated = applyBudgetInput(message, budgets);

    for (const budget of updated) {
      await prisma.budget.upsert({
        where: { category: budget.category },
        update: { limit: budget.limit },
        create: {
          category: budget.category,
          limit: budget.limit,
          spent: budget.spent,
          period: budget.period
        }
      });
    }

    const budgets = await prisma.budget.findMany();
    const warnings = budgets.map((budget) => {
      const status = getBudgetStatus(budget);
      return {
        category: budget.category,
        label: status.label
      };
    });

    return NextResponse.json({
      intent,
      reply: "Siap, budget sudah disimpan. Tinggal tulis lagi kalau mau ganti.",
      budgets,
      warnings
    });
  }

  if (intent === "correction") {
    const last = await prisma.transaction.findFirst({ orderBy: { createdAt: "desc" } });
    if (!last) {
      return NextResponse.json({ reply: "Belum ada transaksi untuk dikoreksi." });
    }

    const lower = message.toLowerCase();
    if (lower.includes("hapus") || lower.includes("undo")) {
      await prisma.transaction.delete({ where: { id: last.id } });
      return NextResponse.json({
        intent,
        reply: "Oke, transaksi terakhir sudah aku hapus.",
        transactions: await prisma.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 20 })
      });
    }

    const amount = extractAmount(message);
    if (amount > 0) {
      await prisma.transaction.update({
        where: { id: last.id },
        data: { amount, confidenceScore: 0.9 }
      });
      return NextResponse.json({
        intent,
        reply: "Sudah aku update jumlahnya.",
        transactions: await prisma.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 20 })
      });
    }

    return NextResponse.json({ reply: "Aku coba update, tapi butuh angka baru. Coba sebutkan nominalnya." });
  }

  if (intent === "query") {
    const monthStart = new Date();
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);

    const transactions = await prisma.transaction.findMany({
      where: { date: { gte: monthStart } }
    });
    const spending = transactions.filter((tx) => tx.type === "expense").reduce((acc, tx) => acc + tx.amount, 0);

    return NextResponse.json({
      intent,
      reply: `Bulan ini total pengeluaran kamu ${new Intl.NumberFormat("id-ID").format(spending)}.`,
      summary: { spending }
    });
  }

  const parsed = await parseWithGemini(message, now).catch(() => fallbackParse(message, now));
  const list = parsed.transactions ?? [];

  if (list.length === 0) {
    return NextResponse.json({ reply: "Aku belum yakin inputnya. Bisa ditulis lebih jelas?" });
  }

  const created = await Promise.all(
    list.map(async (tx) => {
      const remembered = tx.merchant ? await getMerchantCategory(tx.merchant) : null;
      const fallbackCategory = (await getLastCategory()) ?? tx.category;
      const category = remembered ?? tx.category ?? fallbackCategory;

      const createdTx = await prisma.transaction.create({
        data: {
          type: tx.type,
          amount: Math.round(tx.amount),
          category,
          date: new Date(tx.date),
          merchant: tx.merchant,
          source: tx.source,
          rawInput: tx.raw_input,
          confidenceScore: tx.confidence_score
        }
      });

      if (tx.merchant) {
        await setMerchantCategory(tx.merchant, category);
      }
      await setLastCategory(category);
      return createdTx;
    })
  );

  return NextResponse.json({
    intent,
    reply: parsed.reply ?? "Oke, aku catat dulu ya.",
    transactions: created,
    warning: created.some((tx) => tx.amount === 0)
      ? "Hmm, aku kurang yakin jumlahnya. Mau dicek?"
      : undefined
  });
}
