import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";

export async function GET() {
  const budgets = await prisma.budget.findMany({
    orderBy: { updatedAt: "desc" }
  });
  return NextResponse.json({ budgets });
}
