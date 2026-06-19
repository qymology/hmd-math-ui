-- ============================================================
-- Database Radian — skema Supabase
-- Jalankan di Supabase Dashboard → SQL Editor → New query → Run.
-- ============================================================

-- 1) Tabel arsip soal -----------------------------------------
create table if not exists public.soal (
  id             uuid primary key default gen_random_uuid(),
  mata_kuliah    text not null,
  kode_mk        text,
  tahun          int,
  semester       text check (semester in ('Ganjil', 'Genap')),
  jenis          text check (jenis in ('UTS', 'UAS', 'Kuis', 'Latihan')),
  dosen          text,
  topik          text[] not null default '{}',
  ada_kunci      boolean not null default false,
  file_path      text not null,                 -- path di storage bucket 'soal-files'
  file_type      text check (file_type in ('pdf', 'png')),
  uploader_email text,
  uploader_id    uuid references auth.users (id) on delete set null,
  created_at     timestamptz not null default now()
);

create index if not exists soal_mata_kuliah_idx on public.soal (mata_kuliah);
create index if not exists soal_created_at_idx   on public.soal (created_at desc);

-- 2) Row Level Security ---------------------------------------
alter table public.soal enable row level security;

-- Semua orang boleh MELIHAT (publik, tanpa login).
drop policy if exists "soal_public_read" on public.soal;
create policy "soal_public_read"
  on public.soal for select
  using (true);

-- Hanya pengguna login dengan email UI (apa pun yang diakhiri ui.ac.id) yang boleh MENAMBAH.
drop policy if exists "soal_ui_insert" on public.soal;
create policy "soal_ui_insert"
  on public.soal for insert
  to authenticated
  with check (
    auth.jwt() ->> 'email' ilike '%ui.ac.id'
    and uploader_id = auth.uid()
  );

-- 3) Storage bucket untuk file PDF/PNG ------------------------
insert into storage.buckets (id, name, public)
values ('soal-files', 'soal-files', true)
on conflict (id) do nothing;

-- Publik boleh download file.
drop policy if exists "soal_files_public_read" on storage.objects;
create policy "soal_files_public_read"
  on storage.objects for select
  using (bucket_id = 'soal-files');

-- Hanya pengguna login dengan email UI yang boleh upload file.
drop policy if exists "soal_files_ui_insert" on storage.objects;
create policy "soal_files_ui_insert"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'soal-files'
    and auth.jwt() ->> 'email' ilike '%ui.ac.id'
  );
