# JCL Academy

Starter frontend untuk platform pembelajaran Muaythai JCL Academy.

## Teknologi
- React + TypeScript + Vite
- Supabase JS (auth integration placeholder)
- Lucide React

## Menjalankan secara lokal
1. Install Node.js versi LTS.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env.local`.
4. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` setelah project Supabase dibuat.
5. Jalankan `npm run dev`.

## Build
```bash
npm run build
```

Folder hasil build: `dist`.

## Status
Ini adalah fondasi UI/UX tahap pertama. Data roadmap dan checklist saat ini masih contoh lokal di browser, belum tersimpan ke database. Login memerlukan konfigurasi Supabase Auth. Jangan gunakan untuk menerima pembayaran atau menyimpan data peserta sebelum backend, RLS, dan alur pembayaran selesai diuji.
