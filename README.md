# Situs HMDM FMIPA UI 2026

Website resmi **Himpunan Mahasiswa Departemen Matematika FMIPA Universitas Indonesia** — _Bersatu Dobrak Limitasi._

🔗 **Live:** https://hmd-math-ui.vercel.app

## Fitur

- **Profil himpunan** — struktur 13 departemen/biro + halaman detail per unit, bagan pengurus inti, program kerja + halaman detail per proker
- **Database Radian** — arsip soal ujian yang bisa difilter & dipratinjau (upload khusus email UI)
- **Admin dashboard** (`/admin`) — pengurus terdaftar bisa mengedit konten (deskripsi, tugas, proker, foto, kontak) langsung dari browser, **tanpa perlu deploy ulang**
- **Asisten kuliah** (`/akun`) — profil & jadwal kuliah per mahasiswa

## Teknologi

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase](https://supabase.com) — auth magic-link, database (RLS), storage

## Menjalankan secara lokal

```bash
git clone https://github.com/qymology/hmd-math-ui.git
cd hmd-math-ui
npm install
cp .env.example .env.local   # lihat catatan di bawah
npm run dev
```

Buka http://localhost:3000.

> **Env:** nilai di `.env.example` adalah _anon key_ publik Supabase (memang dikirim ke browser; data dilindungi RLS). Kalau nilainya sudah berubah, minta ke pengelola atau lihat Vercel → Settings → Environment Variables.

## Struktur penting

| Lokasi | Isi |
|---|---|
| `src/lib/data.ts` | **Data inti** — struktur divisi, nama pengurus, program kerja. Sebagian besar revisi konten statis terjadi di sini. |
| `src/lib/konten.ts` | Penggabung data statis + override dari Supabase (hasil edit di `/admin`) |
| `src/app/` | Halaman (App Router): `/` `/struktur/[slug]` `/program-kerja/[slug]` `/database-radian` `/admin` dll. |
| `src/components/` | Komponen UI (navbar, footer, kartu, editor admin, dll.) |
| `src/app/globals.css` | Design system: palet maroon+emas, tombol, kartu, animasi |
| `supabase/*.sql` | Skema database + RLS. Jalankan di Supabase → SQL Editor bila setup project baru. |

### Aturan penting konten

**Jangan mengarang data.** Nama pengurus, deskripsi divisi, dan program kerja harus berasal dari sumber resmi (Grand Design / keputusan pengurus). Kalau belum ada datanya, biarkan kosong atau beri placeholder yang jelas.

### Konten dinamis vs statis

- **Lewat `/admin`** (tanpa coding, tanpa deploy): deskripsi divisi, tugas & fungsi, proker + foto, kontak pengurus, foto BPH, status/galeri/tautan proker. Akses diatur tabel `admins` di Supabase.
- **Lewat kode** (perlu deploy): struktur/nama pengurus (`src/lib/data.ts`), tampilan, halaman baru.

## Deploy

Push / merge ke branch `main` → **Vercel otomatis build & deploy** (±1–2 menit). Tidak ada langkah manual.

Konfigurasi Vercel: env `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
Konfigurasi Supabase: Authentication → URL Configuration harus memuat domain situs (untuk magic-link).

## Cara berkontribusi

1. Buat branch: `git checkout -b fitur/nama-fitur`
2. Kerjakan perubahan, lalu pastikan lolos: `npx tsc --noEmit` dan `npm run build`
3. Push branch & buka Pull Request ke `main`
4. Setelah di-merge, otomatis tayang

> Butuh akses push? Minta ditambahkan sebagai collaborator ke pengelola repo. Kontributor luar bisa fork + PR.
