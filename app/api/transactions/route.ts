import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";

export async function GET() {
  const transactions = await prisma.transaction.findMany({
    orderBy: { createdAt: "desc" },
    take: 100
  });
  return NextResponse.json({ transactions });
}
