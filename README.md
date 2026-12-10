# CapBook — Sistem Pembukuan & Manajemen Penjualan Bisnis Topi

CapBook adalah aplikasi berbasis web untuk mencatat transaksi penjualan, mengelola stok varian topi berdasarkan grade kualitas, memantau pengeluaran operasional, serta menghitung laba rugi bersih secara real-time.

## Fitur Utama

* **Dashboard Ringkasan Keuangan:** Menampilkan metrik Omzet Hari Ini, Omzet Bulan Ini, Total Pengeluaran, dan Laba Bersih beserta grafik perbandingan harian dan bulanan.
* **Analisis Produk & Peringatan Stok:** Daftar produk paling cepat laku (*fast-moving items*) dalam 7 dan 30 hari terakhir sebagai panduan kulakan, serta notifikasi otomatis jika stok tersisa di bawah 5 unit.
* **Manajemen Varian & Stok (Grade A, B, C, D):** Pencatatan stok, Harga Pokok Penjualan (HPP), harga eceran, dan harga grosir secara terpisah untuk setiap model dan grade topi. Stok berkurang otomatis saat transaksi dicatat.
* **Transaksi Penjualan & Cetak Nota Digital:**
  * Mendukung harga otomatis untuk pembeli **Eceran** maupun **Grosir**.
  * Pencatatan kanal penjualan (Offline, WhatsApp, Shopee, TikTok Shop, Tokopedia) beserta potongan diskon dan biaya admin marketplace.
  * Pratinjau dan cetak dokumen siap print/PDF (Struk ringkas untuk Eceran dan Invoice formal untuk Grosir).
* **Pencatatan Pengeluaran Operasional:** Pencatatan biaya non-produk seperti kardus kemasan pelindung topi, biaya sablon/bordir, iklan, dan perlengkapan lainnya.
* **Laporan Laba Rugi & Ekspor Data:** Riwayat keuangan gabungan dengan filter tanggal, ringkasan kalkulasi laba bersih, serta fitur unduh laporan ke format **Excel (`.xlsx`)** dan **CSV**.
* **Keamanan Login Admin:** Proteksi akses halaman menggunakan Supabase Authentication agar data pembukuan hanya dapat diakses oleh pemilik usaha.

## Teknologi yang Digunakan

* **Framework:** Next.js (App Router) & TypeScript
* **Styling & Ikon:** Tailwind CSS & Lucide React
* **Database & Autentikasi:** Supabase (PostgreSQL & Supabase Auth)
* **Ekspor Dokumen:** SheetJS (`xlsx`)
* **Deployment:** Vercel

---

## Panduan Instalasi & Menjalankan di Lokal

### 1. Persiapan Database (Supabase)
1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka menu **SQL Editor**, salin seluruh isi file `supabase/schema.sql`, lalu jalankan (**Run**) untuk membuat tabel dan aturan keamanan.
3. Buka menu **Authentication > Users**, lalu klik **Add user > Create new user** untuk membuat akun email dan password admin.
4. Salin **Project URL** dan **Publishable Key** dari menu **Project Settings > API** (atau tombol **Connect**).

### 2. Konfigurasi Environment Variable
Buat atau buka file `.env.local` di direktori utama proyek, lalu isi dengan kredensial Supabase Anda:

```env
NEXT_PUBLIC_SUPABASE_URL=[https://kode-project-anda.supabase.co](https://kode-project-anda.supabase.co)
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xxxxxxxxxxxxxxxx
