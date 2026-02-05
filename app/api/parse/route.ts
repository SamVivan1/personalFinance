import { NextResponse } from "next/server";
import { parseInput } from "@/lib/parser";

export async function POST(request: Request) {
  const body = await request.json();
  const input = body?.input ?? "";
  const transactions = parseInput(String(input));
  return NextResponse.json({ transactions });
}
