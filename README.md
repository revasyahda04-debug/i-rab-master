# IRAB MASTER — مختبر الإعراب

Website statis untuk belajar Nahwu dan berlatih analisis I'rab. Dibangun dengan React, TypeScript, Vite, dan Tailwind CSS.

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

- Beranda dan dashboard progres.
- Materi Nahwu terstruktur.
- Laboratorium analisis I'rab kata demi kata.
- Latihan bertahap 10 level (contoh awal dan kerangka level lanjutan).
- Kunci jawaban dan penjelasan sebab-akibat.
- Game tebak kedudukan kata, susun kata, detektif I'rab, dan tantangan waktu.
- Penyimpanan progres menggunakan LocalStorage, tanpa login.

## Catatan akademik

Konten soal dan pembahasan dalam starter project ini adalah materi demonstrasi yang perlu ditinjau oleh pengajar/ahli Nahwu sebelum digunakan sebagai bahan ajar formal. Sistem penilaian saat ini memakai jawaban terstruktur dan belum melakukan parsing bahasa Arab otomatis.
