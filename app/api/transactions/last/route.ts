import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";

export async function DELETE() {
  const last = await prisma.transaction.findFirst({ orderBy: { createdAt: "desc" } });
  if (!last) {
    return NextResponse.json({ message: "Belum ada transaksi." }, { status: 404 });
  }
  await prisma.transaction.delete({ where: { id: last.id } });
  return NextResponse.json({ transaction: last });
}
