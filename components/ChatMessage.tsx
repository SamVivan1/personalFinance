import { ChatMessage as Message } from "@/lib/types";
import { formatRupiah } from "@/lib/utils";

type ChatMessageProps = {
  message: Message;
  onUndo?: (id: string) => void;
  onEdit?: (id: string, amount: number) => void;
};

export default function ChatMessage({ message, onUndo, onEdit }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm shadow-soft ${
          isUser ? "bg-ink text-white" : "bg-white/90 text-ink"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        {message.meta?.transactions && message.meta.transactions.length > 0 && (
          <div className="mt-3 space-y-2 text-xs">
            {message.meta.transactions.map((tx) => (
              <div
                key={tx.id}
                className="rounded-xl border border-ink/10 bg-fog px-3 py-2 text-ink"
              >
                <div className="font-semibold">
                  {tx.type === "expense" ? "Expense" : "Income"} • {tx.category}
                </div>
                <div>
                  {formatRupiah(tx.amount)} • {new Date(tx.date).toLocaleDateString("id-ID")}
                </div>
                <div className="text-ink/60">{tx.merchant}</div>
                <div className="mt-2 flex gap-2">
                  <button
                    className="rounded-full border border-ink/10 px-3 py-1 text-[11px]"
                    onClick={() => {
                      const next = window.prompt("Masukkan nominal baru", String(tx.amount));
                      if (!next) return;
                      const num = Number(next.replace(/[.,]/g, ""));
                      if (Number.isNaN(num)) return;
                      onEdit?.(tx.id, num);
                    }}
                    type="button"
                  >
                    Edit
                  </button>
                  <button
                    className="rounded-full border border-ink/10 px-3 py-1 text-[11px]"
                    onClick={() => onUndo?.(tx.id)}
                    type="button"
                  >
                    Undo
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {message.meta?.warning && (
          <div className="mt-2 rounded-lg bg-yellow-100 px-3 py-2 text-xs text-ink">
            {message.meta.warning}
          </div>
        )}
      </div>
    </div>
  );
}
