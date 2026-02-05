import { formatRupiah } from "@/lib/utils";

export function BarChart({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex h-28 items-end gap-2">
      {values.map((value, index) => {
        const height = Math.round((value / max) * 100);
        return (
          <div
            key={`bar-${index}`}
            className="flex-1 rounded-xl bg-ink/10"
            style={{ height: `${height}%` }}
            title={formatRupiah(value)}
          />
        );
      })}
    </div>
  );
}

export function DonutChart({ value, total }: { value: number; total: number }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / total, 1);
  const dash = circumference * progress;

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#e7dfd5"
          strokeWidth="12"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#1f6feb"
          strokeWidth="12"
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-xs text-ink/60">Terpakai</p>
        <p className="text-sm font-semibold">{Math.round(progress * 100)}%</p>
      </div>
    </div>
  );
}
