# IRAB MASTER — مختبر الإعراب

Website interaktif untuk belajar Nahwu dan berlatih analisis I'rab. Dibangun dengan React, TypeScript, Vite, dan Tailwind CSS.

## Menjalankan di komputer

Pastikan Node.js versi 18 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang muncul di terminal.

## Build produksi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist`.

## Deploy ke Vercel

1. Unggah folder proyek ini ke repositori GitHub.
2. Impor repositori tersebut di Vercel.
3. Vercel akan mendeteksi Vite secara otomatis.
4. Build command: `npm run build`
5. Output directory: `dist`

## Fitur

- Beranda dan dashboard progres belajar.
- 12 materi Nahwu dengan penjelasan, kaidah inti, langkah analisis, kesalahan umum, dan contoh I'rab.
- Laboratorium analisis I'rab kata demi kata.
- Latihan bertahap 10 level.
- Kunci jawaban dan alasan gramatikal pada latihan.
- Empat game edukatif: Tebak Kedudukan, Susun Kalimat, Detektif I'rab, dan Tantangan Waktu.
- Setiap game memiliki 10 soal, umpan balik, pembahasan, dan hasil akhir.
- XP serta nilai terbaik game disimpan melalui LocalStorage, tanpa login.

## Catatan akademik

Konten materi dan soal merupakan bahan ajar pengantar. Istilah, harakat, contoh, dan pembahasan tetap disarankan untuk ditinjau oleh pengajar atau ahli Nahwu sebelum digunakan dalam pembelajaran formal.
