import { BarChart, DonutChart } from "@/components/Charts";
import { prisma } from "@/lib/server/db";
import { formatRupiah } from "@/lib/utils";
import { getBudgetStatus } from "@/lib/budget";

export default async function DashboardPage() {
  const transactions = await prisma.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 30 });
  const budgets = await prisma.budget.findMany();
  const today = new Date().toDateString();
  const todaySpend = transactions
    .filter((tx) => tx.type === "expense" && new Date(tx.date).toDateString() === today)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const monthlySpend = transactions
    .filter((tx) => tx.type === "expense" && new Date(tx.date) >= monthStart)
    .reduce((acc, tx) => acc + tx.amount, 0);
  const income = transactions
    .filter((tx) => tx.type === "income" && new Date(tx.date) >= monthStart)
    .reduce((acc, tx) => acc + tx.amount, 0);
  const balance = income - monthlySpend;
  const spentByCategory = transactions
    .filter((tx) => tx.type === "expense" && new Date(tx.date) >= monthStart)
    .reduce<Record<string, number>>((acc, tx) => {
      acc[tx.category] = (acc[tx.category] ?? 0) + tx.amount;
      return acc;
    }, {});

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl bg-white/90 p-5 shadow-card">
          <p className="text-xs uppercase text-ink/60">Hari ini</p>
          <p className="mt-2 font-display text-2xl">{formatRupiah(todaySpend)}</p>
          <p className="text-sm text-ink/60">Pengeluaran</p>
        </div>
        <div className="rounded-2xl bg-white/90 p-5 shadow-card">
          <p className="text-xs uppercase text-ink/60">Bulan ini</p>
          <p className="mt-2 font-display text-2xl">{formatRupiah(monthlySpend)}</p>
          <p className="text-sm text-ink/60">Total spending</p>
        </div>
        <div className="rounded-2xl bg-white/90 p-5 shadow-card">
          <p className="text-xs uppercase text-ink/60">Saldo</p>
          <p className="mt-2 font-display text-2xl">{formatRupiah(balance)}</p>
          <p className="text-sm text-ink/60">Kas tersedia</p>
        </div>
        <div className="rounded-2xl bg-ink p-5 text-white shadow-card">
          <p className="text-xs uppercase text-white/70">Ringkas</p>
          <p className="mt-2 font-display text-2xl">Cepat & santai</p>
          <p className="text-sm text-white/70">Catat tanpa form</p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white/90 p-6 shadow-card md:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Tren 7 hari</p>
              <p className="text-xs text-ink/60">Update otomatis</p>
            </div>
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold">Stabil</span>
          </div>
          <div className="mt-6">
            <BarChart values={[120000, 80000, 150000, 90000, 50000, 130000, 100000]} />
          </div>
        </div>
        <div className="rounded-2xl bg-white/90 p-6 shadow-card">
          <p className="text-sm font-semibold">Budget bulan ini</p>
          <div className="mt-4 flex items-center justify-between">
            <DonutChart
              value={spentByCategory[budgets[0]?.category ?? ""] ?? 0}
              total={budgets[0]?.limit ?? 1}
            />
            <div>
              <p className="text-sm font-semibold">{budgets[0]?.category ?? "Belum ada"}</p>
              <p className="text-xs text-ink/60">
                {formatRupiah(spentByCategory[budgets[0]?.category ?? ""] ?? 0)} dari{" "}
                {formatRupiah(budgets[0]?.limit ?? 0)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white/90 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Budget aktif</p>
            <span className="text-xs text-ink/60">Soft warning</span>
          </div>
          <div className="mt-4 space-y-4">
            {budgets.map((budget) => {
              const spent = spentByCategory[budget.category] ?? 0;
              const status = getBudgetStatus({ ...budget, spent });
              const percent = Math.round((spent / budget.limit) * 100);
              return (
                <div key={budget.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{budget.category}</span>
                    <span className="text-ink/60">{percent}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-sand">
                    <div
                      className={`h-2 rounded-full ${status.color}`}
                      style={{ width: `${Math.min(percent, 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-ink/60">
                    {status.label} • {formatRupiah(spent)} / {formatRupiah(budget.limit)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-2xl bg-white/90 p-6 shadow-card">
          <p className="text-sm font-semibold">Cepat tanya</p>
          <p className="mt-2 text-sm text-ink/60">
            Tanya langsung di chat seperti “bulan ini paling boros apa?” atau “minggu ini habis berapa buat
            jajan?”.
          </p>
          <div className="mt-6 rounded-2xl bg-fog p-4">
            <p className="text-xs uppercase text-ink/50">Insight cepat</p>
            <p className="mt-2 text-lg font-semibold">Jajan naik 18% dibanding minggu lalu.</p>
            <p className="text-xs text-ink/60">Coba set limit hiburan 300k untuk rem otomatis.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
