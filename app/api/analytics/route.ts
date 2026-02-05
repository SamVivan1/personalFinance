import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";

export async function GET() {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - 6);
  weekStart.setHours(0, 0, 0, 0);

  const [transactions, budgets] = await Promise.all([
    prisma.transaction.findMany({ where: { date: { gte: monthStart } } }),
    prisma.budget.findMany()
  ]);

  const spending = transactions.filter((tx) => tx.type === "expense");
  const income = transactions.filter((tx) => tx.type === "income");

  const monthSpend = spending.reduce((acc, tx) => acc + tx.amount, 0);
  const monthIncome = income.reduce((acc, tx) => acc + tx.amount, 0);
  const byCategory = spending.reduce<Record<string, number>>((acc, tx) => {
    acc[tx.category] = (acc[tx.category] ?? 0) + tx.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0] ?? ["-", 0];

  const weekSpend = spending
    .filter((tx) => new Date(tx.date) >= weekStart)
    .reduce((acc, tx) => acc + tx.amount, 0);

  return NextResponse.json({
    monthSpend,
    monthIncome,
    weekSpend,
    topCategory: { name: topCategory[0], total: topCategory[1] },
    budgets
  });
}
