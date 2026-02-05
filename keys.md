# Key & Secret Setup

Semua key sengaja pakai placeholder agar kamu bisa isi sendiri.

## 1) Gemini API Key
- Buat API key di Google AI Studio.
- Isi variabel `GEMINI_API_KEY` di `.env`.

Contoh:
```
GEMINI_API_KEY="REPLACE_WITH_YOUR_KEY"
GEMINI_MODEL="gemini-2.0-flash"
```

## 2) Database
Untuk Docker local, gunakan default di `.env.example`:
```
DATABASE_URL="postgresql://lazy_finance:lazy_finance_password@db:5432/lazy_finance"
```

Jika kamu pakai Postgres lain, ganti host, user, password, db sesuai kebutuhan.

## 3) OCR
OCR memakai `tesseract.js` (gratis). Kalau mau dimatikan:
```
OCR_DISABLED="true"
```

## File yang perlu kamu edit
- `.env`
- `docker-compose.yml` (opsional jika kamu ganti kredensial DB)
