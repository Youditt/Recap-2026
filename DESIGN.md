# DESIGN.md: Recap 2026 Pasangan (Edisi Jurnal Editorial Hangat)

## 1. Design Read & Dials
> Reading this as: personal 2026 year-in-review editorial keepsake for a couple, in a warm printed-zine and memory-journal visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

- **ENERGY 2 (Balanced)**: Hangat, berkarakter, terasa seperti majalah tahunan cetak yang personal, tidak kaku dan tidak berlebihan.
- **RHYTHM 3 (Asymmetric & Varied)**: Setiap bagian memakai komposisi yang berbeda sesuai perannya (sampul asimetris 60/40, daftar indeks dua kolom 1/3 + 2/3, linimasa berselang-seling, surat dua kolom berhadapan, dan kapsul waktu penuh lebar).
- **MOTION 2 (Purposeful Transitions)**: Transisi halus saat membuka panel sunting, pergantian filter linimasa, dan kemunculan bab saat scroll (`IntersectionObserver` satu kali), tunduk pada `prefers-reduced-motion: reduce`. Tanpa animasi berulang tanpa henti.

## 2. Identitas Visual & Motif
- **Motif Identitas**: *Cap Arsip & Indeks Tepi* (Archival Stamp & Margin Index). Setiap bab ditandai nomor indeks (`01` sampai `05`), garis pemisah tipis (`1px solid`), dan cap tanggal bergaya prangko arsip untuk menandai momen.
- **Aksen Tunggal**: Warna terakota/segel lilin (`--accent`) hanya dipakai di titik kunci: tombol aksi utama, penanda bab aktif, tanggal cap arsip, dan garis fokus keyboard.

## 3. Palet Warna (Terverifikasi WCAG AA)
Dibatasi pada permukaan netral hangat (kertas arsip / kopi gelap) + 1 warna aksen terakota (R-29). Mendukung mode Terang (Kertas Pagi) dan mode Gelap (Jurnal Malam) secara penuh (R-21, R-34).

### Mode Terang (Default: Kertas Pagi)
- `--bg-paper`: `#F6F1E7` (Kertas arsip krem hangat)
- `--bg-surface`: `#EFE8DA` (Permukaan linen untuk panel dan kartu)
- `--ink-primary`: `#1F1B18` (Tinta espresso gelap; kontras 15.19:1 pada `#F6F1E7`)
- `--ink-muted`: `#5C5248` (Sepia lembut untuk keterangan; kontras 6.77:1 pada `#F6F1E7`, 6.25:1 pada `#EFE8DA`)
- `--accent`: `#A63A2B` (Terakota segel lilin; kontras 5.72:1 pada `#F6F1E7`, 5.28:1 pada `#EFE8DA`)
- `--on-accent`: `#F6F1E7` (Teks di atas tombol aksen; kontras 5.72:1)
- `--border-subtle`: `#D6CBB8` (Garis rambut pembagi editorial)
- `--border-control`: `#8A7B6B` (Garis kontrol interaktif; kontras non-teks 3.64:1 pada `#F6F1E7`, 3.36:1 pada `#EFE8DA`)

### Mode Gelap (Jurnal Malam)
- `--bg-paper`: `#191614` (Espresso gelap)
- `--bg-surface`: `#241F1C` (Permukaan kayu/kertas malam)
- `--ink-primary`: `#F3ECE0` (Kertas gading hangat; kontras 15.34:1 pada `#191614`)
- `--ink-muted`: `#C2B6A6` (Batu hangat; kontras 9.03:1 pada `#191614`, 8.18:1 pada `#241F1C`)
- `--accent`: `#E06D58` (Terakota hangat; kontras 5.57:1 pada `#191614`, 5.05:1 pada `#241F1C`)
- `--on-accent`: `#191614` (Teks gelap di atas tombol aksen; kontras 5.57:1)
- `--border-subtle`: `#3D3530` (Garis rambut gelap)
- `--border-control`: `#8F8275` (Garis kontrol interaktif; kontras non-teks 4.36:1 pada `#241F1C`)

## 4. Tipografi (R-06)
- **Display & Judul Editorial**: `'Newsreader', Georgia, 'Times New Roman', serif` (dipilih karena proporsi buku sastra dan huruf miringnya terasa akrab untuk catatan pribadi dan tanggal).
- **Teks Isi & Kontrol UI**: `'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif` (dipilih karena keterbacaan tinggi pada bahasa Indonesia di layar ponsel maupun desktop, tanpa kesan kaku).
- **Skala Fluida**: Menggunakan `clamp()` agar judul utama dan jarak antarbagian menyesuaikan otomatis dari layar 360px hingga 1440px (R-03).

## 5. Struktur Halaman & Narasi (R-05, C-3)
1. **Navigasi Masthead**: Nomor edisi (`EDISI 2026`), tautan ke 4 bagian nyata halaman, tombol ganti tema Siang/Malam, dan tombol buka panel kustomisasi ("Isi Data Kalian"). Di layar kecil berubah menjadi tombol menu berlabel `"Menu"` dengan laci navigasi aksesibel.
2. **01. Sampul Edisi (`#bab-pembuka`)**: Layout asimetris 60/40. Judul personal dengan placeholder nama pasangan, pengantar singkat, tombol langsung ke studio pengisian data, dan bingkai foto sampul berdimensi tetap (`800x1000`).
3. **02. Indeks Tahun Ini (`#ringkasan-tahun`)**: Layout 1/3 + 2/3. Kiri menampilkan penghitung hari kebersamaan yang dihitung otomatis hanya jika tanggal jadian asli diisi (jika belum, menampilkan placeholder jujur). Kanan menampilkan tabel indeks 4 sorotan tahunan yang bisa disunting.
4. **03. Linimasa Dua Belas Bulan (`#linimasa`)**: Filter per kuartal (`Semua`, `Jan - Mar`, `Apr - Jun`, `Jul - Sep`, `Okt - Des`), kotak pencarian nyata, dan tombol "+ Tambah Momen". Memiliki status Kosong, Memuat, dan Error yang jelas (R-27).
5. **04. Ruang Suara Berdua (`#catatan-kecil`)**: Dua kolom surat berhadapan untuk catatan singkat dari masing-masing pasangan, lengkap dengan modal sunting langsung.
6. **05. Kapsul Waktu 2027 (`#surat-untuk-2027`)**: Formulir harapan untuk tahun 2027 yang tersimpan ke `localStorage`, dilengkapi ekspor arsip `.json`, impor arsip `.json`, dan mode cetak PDF (`window.print()`).

## 6. Aturan Kejujuran Data (R-17, R-23, R-38)
Tidak ada nama fiktif, foto stok yang diklaim sebagai foto pasangan, atau angka statistik karangan. Seluruh bagian yang belum diisi pengguna memakai penanda placeholder eksplisit (seperti `[NAMA KAMU]`, `[TANGGAL JADIAN]`, `[FOTO SAMPUL KALIAN]`) sampai pengguna mengisinya sendiri melalui studio kustomisasi.
