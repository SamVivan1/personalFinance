"use client";

import { useEffect, useState } from "react";
import ChatInput from "@/components/ChatInput";
import ChatMessage from "@/components/ChatMessage";
import { ChatMessage as Message, Budget, Transaction } from "@/lib/types";
import { formatRupiah } from "@/lib/utils";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "hello",
      role: "assistant",
      content: "Hai! Tulis apa saja. Aku akan catat otomatis."
    }
  ]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);

  const pushMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  useEffect(() => {
    const load = async () => {
      const [txRes, budgetRes] = await Promise.all([fetch("/api/transactions"), fetch("/api/budgets")]);
      if (txRes.ok) {
        const data = await txRes.json();
        setTransactions(data.transactions ?? []);
      }
      if (budgetRes.ok) {
        const data = await budgetRes.json();
        setBudgets(data.budgets ?? []);
      }
    };
    load();
  }, []);

  const reloadTransactions = async () => {
    const res = await fetch("/api/transactions");
    if (res.ok) {
      const data = await res.json();
      setTransactions(data.transactions ?? []);
    }
  };

  const handleSend = async (value: string) => {
    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: value
    };
    pushMessage(userMessage);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: value })
    });
    const data = await response.json();

    if (data.transactions) {
      setTransactions((prev) => [...data.transactions, ...prev]);
    }
    if (data.budgets) {
      setBudgets(data.budgets);
    }

    pushMessage({
      id: `assistant_${Date.now()}`,
      role: "assistant",
      content: data.reply ?? "Oke, aku catat dulu ya.",
      meta: {
        intent: data.intent,
        transactions: data.transactions,
        warning: data.warning
      }
    });
  };

  const handleFiles = async (files: FileList) => {
    const list = Array.from(files);
    const formData = new FormData();
    list.forEach((file) => formData.append("files", file));

    const response = await fetch("/api/ocr", {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    if (data.transactions) {
      setTransactions((prev) => [...data.transactions, ...prev]);
      pushMessage({
        id: `assistant_${Date.now()}`,
        role: "assistant",
        content: `Aku menemukan ${data.transactions.length} transaksi dari dokumen.`,
        meta: { transactions: data.transactions }
      });
    }
  };

  const handleUndo = async (id: string) => {
    await fetch(`/api/transactions/${id}`, { method: "DELETE" });
    await reloadTransactions();
    pushMessage({
      id: `assistant_${Date.now()}_undo`,
      role: "assistant",
      content: "Oke, transaksi sudah dibatalkan."
    });
  };

  const handleEdit = async (id: string, amount: number) => {
    await fetch(`/api/transactions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount })
    });
    await reloadTransactions();
    pushMessage({
      id: `assistant_${Date.now()}_edit`,
      role: "assistant",
      content: `Sip, nominal diupdate jadi ${formatRupiah(amount)}.`
    });
  };

  const quickStats = transactions.slice(0, 3);

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <section className="rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">Chat Finance</p>
            <p className="text-xs text-ink/60">Natural language, tanpa form</p>
          </div>
          <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold">Online</span>
        </div>
        <div className="mt-6 flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-2 scrollbar-hide">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} onUndo={handleUndo} onEdit={handleEdit} />
          ))}
        </div>
        <div className="mt-6">
          <ChatInput onSend={handleSend} onFiles={handleFiles} />
        </div>
      </section>

      <aside className="space-y-4">
        <div className="rounded-2xl bg-white/90 p-5 shadow-card">
          <p className="text-sm font-semibold">Terakhir dicatat</p>
          <div className="mt-4 space-y-3 text-sm">
            {quickStats.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{tx.category}</p>
                  <p className="text-xs text-ink/60">{tx.merchant}</p>
                </div>
                <p className="font-semibold">{formatRupiah(tx.amount)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-ink p-5 text-white shadow-card">
          <p className="text-xs uppercase text-white/70">Shortcut</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>"kopi 25k"</li>
            <li>"budget makan 1.5jt"</li>
            <li>"yang tadi harusnya 30k"</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
