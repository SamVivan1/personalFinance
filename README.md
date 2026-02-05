# Lazy Finance PWA (Fullstack)

Aplikasi PWA untuk pencatatan keuangan yang super minim friksi, siap deploy di homelab via Docker.

## Stack
- Next.js (App Router) + TypeScript + Tailwind
- Prisma + PostgreSQL
- Gemini API (LLM parsing)
- OCR gratis via `tesseract.js`
- PWA: manifest + service worker

## Fitur Utama
- Chat-based input (natural language)
- Upload foto/screenshot/PDF + OCR
- Koreksi via chat (undo / edit nominal)
- Dashboard ringkas + budget progress
- API backend lengkap

## Setup Lokal (Tanpa Docker)
1. Copy env:
```
cp .env.example .env
```
2. Jalankan Postgres dan update `DATABASE_URL` di `.env`.
3. Install deps:
```
npm install
```
4. Generate Prisma client + migrasi:
```
npx prisma generate
npx prisma migrate dev --name init
```
5. Jalankan dev server:
```
npm run dev
```

## Deploy via Docker (Homelab)
1. Copy env:
```
cp .env.example .env
```
2. Isi `GEMINI_API_KEY`.
3. Build & run:
```
docker compose up --build
```

## Struktur API
- `POST /api/chat` → proses pesan chat (parse, budget, correction, query)
- `POST /api/ocr` → OCR bulk (image/PDF) dan auto create transaksi
- `GET /api/transactions` → list transaksi
- `PATCH /api/transactions/:id` → edit transaksi
- `DELETE /api/transactions/:id` → undo transaksi
- `DELETE /api/transactions/last` → undo transaksi terakhir
- `GET /api/budgets` → list budget
- `GET /api/analytics` → ringkasan analytics (month/weekly/top category)

## Catatan Implementasi
- Parsing utama via Gemini, fallback ke rule-based parser jika gagal.
- OCR memakai `tesseract.js` (gratis, bisa dimatikan).
- Semua data tersimpan di Postgres.

## Kunci & Secrets
Lihat `keys.md` untuk detail penggantian key.
