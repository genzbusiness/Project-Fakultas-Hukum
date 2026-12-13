# SIH FH USK — Portal Fakultas Hukum Universitas Syiah Kuala

Portal resmi Fakultas Hukum Universitas Syiah Kuala (FH USK) berbasis **Laravel + Inertia.js + React + Tailwind CSS**. Tampilan menggunakan identitas **merah maroon dan gold**, dengan **hero slideshow** di beranda yang menampilkan pesan sambutan, sorotan akademik, berita terbaru, dan tautan cepat — mengikuti pola website fakultas seperti `fmipa.usk.ac.id`.

## Fitur

- **Hero slideshow** full-bleed dengan 4 slide, autoplay, pause/play, navigasi panah, dot indicator, dukungan swipe, dan pill “Berita Terbaru”.
- **Tema merah & gold** yang konsisten di seluruh halaman (navbar, footer, kartu, tabel, tombol, badge).
- **Data resmi FH USK** yang terpusat di `resources/js/data/fhUsk.js`:
  - Profil fakultas, visi, misi, dan tujuan.
  - Pimpinan periode 2026–2030 (Dekan, 3 Wakil Dekan, Kepala Departemen, Ketua Program Studi, Kepala Bagian).
  - 4 program studi beserta SK dan peringkat akreditasi BAN-PT.
  - 6 rumpun keilmuan / departemen.
  - 95 dosen dengan NIP, jabatan fungsional, pangkat, dan rumpun keilmuan.
  - 7 berita terbaru dengan konten lengkap.
  - Pengumuman, kalender akademik 2026/2027, dokumen resmi, mitra internasional, fasilitas, jurnal, dan alumni.
- **Halaman lengkap**: Beranda, Sejarah & Visi Misi, Profil Pimpinan, Struktur Organisasi, Akreditasi, Departemen, Berita, Direktori Dosen, Kelas Internasional, Karya & Prestasi, Kontak, Dokumen, Pengumuman, serta halaman akademik.
- **Responsif** untuk desktop, tablet, dan mobile.
- **Aksesibilitas**: navigasi keyboard pada slideshow, `aria-label`, `aria-expanded`, `aria-current`, `inert` pada drawer mobile, dan live region untuk slide.

## Teknologi

- PHP 8.3+ / Laravel 13
- Inertia.js 3
- React 19
- Tailwind CSS 4
- Vite 8

## Menjalankan Proyek

### 1. Prasyarat

- PHP 8.3+ dan Composer
- Node.js 20+ dan npm
- MySQL (sesuai `.env`) atau SQLite

### 2. Instalasi

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
```

Sesuaikan koneksi database di `.env`, lalu:

```bash
php artisan migrate
npm run build
php artisan serve
```

Buka `http://localhost:8000`.

### 3. Mode Pengembangan

```bash
npm run dev
php artisan serve
```

### 4. Akses dari Perangkat Lain

Jalankan server agar listen di semua interface:

```bash
php artisan serve --host=0.0.0.0 --port=8080
```

Lalu buka dari perangkat lain di jaringan yang sama:

```
http://<IP-LAN-komputer>:8080
```

Jika Windows Firewall memblokir, izinkan port 8080 (PowerShell sebagai Administrator):

```powershell
New-NetFirewallRule -DisplayName "FH USK Dev 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow
```

Untuk akses dari luar jaringan tanpa membuka firewall, gunakan Cloudflare Quick Tunnel:

```bash
cloudflared tunnel --url http://127.0.0.1:8080
```

Cloudflared akan menampilkan URL `https://....trycloudflare.com` yang bisa dibuka dari perangkat mana pun. Tunnel ini bersifat sementara dan publik — hentikan dengan `Ctrl+C` setelah selesai.

> `bootstrap/app.php` sudah mengaktifkan `trustProxies(at: '*')` agar URL aset tetap HTTPS saat diakses melalui tunnel/reverse proxy.

## Sumber Data

Data dikompilasi dari sumber resmi:

- `law.usk.ac.id` — profil fakultas, visi misi, pimpinan, akreditasi, berita.
- `sih.fh.usk.ac.id` — sejarah, pimpinan, dosen, berita, akreditasi.
- `data.usk.ac.id` — jumlah mahasiswa dan tenaga pendidik.
- `usk.ac.id` — kalender akademik 2026/2027 dan informasi universitas.
- `pmb.usk.ac.id` — profil fakultas dan program studi.

Data diperbarui: **Desember 2026**. Beberapa tautan dokumen mengarah ke sumber resmi FH USK/USK/BAN-PT.

## Struktur Data

Seluruh data konten berada di:

```
resources/js/data/fhUsk.js
```

Ekspor utama:

- `faculty`, `stats`, `heroSlides`
- `leadership`, `programs`, `departments`
- `news`, `announcements`, `documents`
- `lecturers`, `partners`, `facilities`, `journals`
- `academicCalendar`, `alumni`, `achievements`

Untuk memperbarui konten, cukup ubah objek/array pada file tersebut.

## Aset Gambar

Gambar disimpan di `public/images/` dalam format WebP untuk performa. Logo fakultas menggunakan `logo-fh-putih.png`.

## Catatan

- Formulir kontak pada halaman `/kontak` merupakan simulasi antarmuka; untuk pengiriman pesan nyata perlu menghubungkan backend/email service.
- Jadwal kuliah dan beberapa data akademik bersifat ilustratif; data final tetap mengacu pada SIAKAD dan pengumuman resmi FH USK.
- Halaman ini merupakan prototipe portal fakultas dan dapat dikembangkan lebih lanjut dengan CMS, autentikasi, dan integrasi SIAKAD.

---

© 2026 Fakultas Hukum Universitas Syiah Kuala.
