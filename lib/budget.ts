import { Budget } from "@/lib/types";

export function getBudgetStatus(budget: Budget) {
  const ratio = budget.spent / budget.limit;
  if (ratio >= 1) return { label: "Melebihi", color: "bg-coral" };
  if (ratio >= 0.9) return { label: "Hampir habis", color: "bg-orange-400" };
  if (ratio >= 0.7) return { label: "Waspada", color: "bg-yellow-300" };
  return { label: "Aman", color: "bg-lime" };
}

export function applyBudgetInput(input: string, budgets: Budget[]): Budget[] {
  const match = input.match(/budget\s+(\w+)\s+(\d+[\d,.]*)\s*(jt|juta|k|rb)?/i);
  if (!match) return budgets;

  const category = match[1];
  let value = Number(match[2].replace(/,/g, "."));
  const unit = match[3];
  if (unit === "jt" || unit === "juta") value *= 1_000_000;
  if (unit === "k" || unit === "rb") value *= 1_000;

  const existing = budgets.find((item) => item.category.toLowerCase() === category.toLowerCase());
  if (existing) {
    existing.limit = value;
    return [...budgets];
  }

  return [
    ...budgets,
    {
      id: `budget_${Date.now()}`,
      category: category[0].toUpperCase() + category.slice(1),
      limit: value,
      spent: 0,
      period: "monthly"
    }
  ];
}
