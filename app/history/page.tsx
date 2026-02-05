import { formatRupiah } from "@/lib/utils";
import { prisma } from "@/lib/server/db";

export default async function HistoryPage() {
  const transactions = await prisma.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white/90 p-6 shadow-card">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold">Riwayat transaksi</p>
            <p className="text-xs text-ink/60">Semua catatan, tanpa ribet.</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full border border-ink/10 bg-fog px-4 py-2 text-xs font-semibold">
              Semua
            </button>
            <button className="rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-semibold">
              Pengeluaran
            </button>
            <button className="rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-semibold">
              Pemasukan
            </button>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex flex-col gap-2 rounded-2xl border border-ink/10 bg-fog p-4 text-sm md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="font-semibold">{tx.category}</p>
                <p className="text-xs text-ink/60">{tx.merchant}</p>
              </div>
              <div className="text-xs text-ink/60">
                {new Date(tx.date).toLocaleDateString("id-ID", {
                  weekday: "short",
                  day: "numeric",
                  month: "short"
                })}
              </div>
              <div className="text-sm font-semibold">{formatRupiah(tx.amount)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
