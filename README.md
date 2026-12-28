# 2026 — Arsip Kenangan Kita (ME & YOU)

Buku kenangan 3D interaktif berbasis Three.js & Canvas 2D dengan pemutar gramofon piringan hitam, tab pembatas bab, editor konten lokal (`Shift + E`), dan **Film Mini** di halaman penutup.

## Struktur Proyek

```text
.
├── index.html          # Shell HTML & dialog editor/modal Film Mini
├── styles.css          # Styling responsif desktop & mobile portrait
├── app.js              # Scene 3D buku, gramofon, generator halaman & Film Mini
├── vendor/
│   └── three.min.js    # Three.js lokal (tanpa bundler/build step)
├── assets/
│   ├── music/          # 3 lagu vinyl + musik Film Mini & sampul album
│   └── photos/         # Foto momen 2026 & aset adegan anime Film Mini
├── vercel.json         # Konfigurasi static hosting & cache header Vercel
├── .vercelignore       # File non-produksi yang dikecualikan saat deploy
└── .gitignore          # File sementara yang dikecualikan dari Git
```

## Menjalankan Secara Lokal

Karena situs ini statis murni tanpa proses build, cukup jalankan HTTP server dari folder root:

```bash
python -m http.server 8765
```

Lalu buka `http://127.0.0.1:8765/`.

## Shortcut Pemilik (Di Browser)

- `Shift + E` — Buka dialog **Sunting Halaman & Unggah Foto** (tersimpan di `localStorage`)
- `Shift + D` — Buka **Daftar Isi**
- `Shift + M` — Putar / jeda musik gramofon

## Upload ke GitHub & Deploy ke Vercel

### 1. Push ke GitHub

```bash
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

### 2. Deploy ke Vercel

1. Masuk ke [vercel.com](https://vercel.com) → **Add New Project** → pilih repository GitHub ini.
2. Pada pengaturan project:
   - **Framework Preset**: `Other`
   - **Build Command**: *(kosongkan)*
   - **Output Directory**: `.`
3. Klik **Deploy** (atau jalankan `npx vercel --prod` dari folder root).
