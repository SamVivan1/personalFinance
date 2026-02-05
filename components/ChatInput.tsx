"use client";

import { useState } from "react";

type ChatInputProps = {
  onSend: (value: string) => void;
  onFiles: (files: FileList) => void;
};

export default function ChatInput({ onSend, onFiles }: ChatInputProps) {
  const [value, setValue] = useState("");

  return (
    <div className="rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-card">
      <div className="flex flex-col gap-3">
        <textarea
          className="min-h-[96px] w-full resize-none rounded-xl border border-ink/10 bg-transparent p-3 text-sm outline-none focus:border-ink/40"
          placeholder="Tulis apa saja... contoh: kopi 25k, gaji 6jt, budget makan 1.5jt"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label className="cursor-pointer rounded-full border border-ink/10 bg-fog px-4 py-2 text-xs font-semibold">
              Upload
              <input
                className="hidden"
                type="file"
                accept="image/*,.pdf"
                multiple
                onChange={(event) => {
                  if (event.target.files) onFiles(event.target.files);
                }}
              />
            </label>
            <span className="text-xs text-ink/60">Foto struk, screenshot, PDF</span>
          </div>
          <button
            className="rounded-full bg-ink px-6 py-2 text-sm font-semibold text-white"
            onClick={() => {
              if (!value.trim()) return;
              onSend(value);
              setValue("");
            }}
            type="button"
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
}
