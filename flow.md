# UX + AI Flow Specification

## Primary Flow (Text)
1. User types anything finance-related
   Example: "kopi 25k", "gaji 6jt"
2. System parses transaction(s)
3. UI shows confirmation bubble
4. User may Edit / Undo / Ignore

---

## Image & Document Flow
1. User uploads image(s) or PDF
2. OCR runs asynchronously
3. Parsed transaction appears in chat
4. User confirms or corrects

---

## Correction Flow
User can type:
- "yang tadi harusnya 30k"
- "itu masukin transport"
- "hapus transaksi terakhir"

System applies changes immediately.

---

## Budget Flow
User types:
- "budget makan 1.5jt per bulan"

System creates budget and shows progress.
Warnings are soft, never scolding.

---

## Query Flow
User types:
- "bulan ini paling boros apa?"
- "minggu ini habis berapa?"

System replies with:
- short text summary
- small inline chart

---

## AI Behavior
- Friendly, calm, non-judgmental
- Never reject input
- If unsure, guess and allow correction
- Remember user habits

---

## Transaction Schema
Transaction:
- id
- type: income | expense
- amount
- category
- date
- merchant
- source: chat | image | pdf
- raw_input
- confidence_score (0–1)

Default categories:
- Makanan
- Transport
- Hiburan
- Belanja
- Tagihan
- Gaji
- Lainnya

---

## Chat Rules
- Accept free text, emoji, mixed language
- Support multiple transactions per message
- Default currency: IDR
- Default date: now
- Undo scope: last transaction or batch
