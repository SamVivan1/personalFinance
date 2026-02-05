export type ParseIntent = "parse" | "budget" | "query" | "correction";

export async function detectIntent(input: string): Promise<ParseIntent> {
  const lower = input.toLowerCase();
  if (lower.includes("budget") || lower.includes("limit")) return "budget";
  if (lower.includes("hapus") || lower.includes("undo") || lower.includes("harusnya")) return "correction";
  if (lower.includes("berapa") || lower.includes("paling") || lower.includes("bandingin")) return "query";
  return "parse";
}
