import { NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const id = params.id;

  const data: {
    amount?: number;
    category?: string;
    merchant?: string;
    date?: string;
    type?: "income" | "expense";
  } = {};

  if (typeof body.amount === "number") data.amount = Math.round(body.amount);
  if (typeof body.category === "string") data.category = body.category;
  if (typeof body.merchant === "string") data.merchant = body.merchant;
  if (typeof body.date === "string") data.date = body.date;
  if (body.type === "income" || body.type === "expense") data.type = body.type;

  const updated = await prisma.transaction.update({
    where: { id },
    data: {
      ...data,
      date: data.date ? new Date(data.date) : undefined
    }
  });

  return NextResponse.json({ transaction: updated });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const deleted = await prisma.transaction.delete({ where: { id: params.id } });
  return NextResponse.json({ transaction: deleted });
}
