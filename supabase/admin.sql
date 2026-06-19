-- ============================================================
-- Admin Dashboard — skema konten editable HMDM
-- Jalankan di Supabase Dashboard → SQL Editor → New query → Run.
-- ============================================================

-- 1) Daftar admin -------------------------------------------------
-- Hanya email yang terdaftar di sini yang boleh mengedit konten.
create table if not exists public.admins (
  email      text primary key,
  nama       text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- Pengguna login boleh mengecek APAKAH DIRINYA admin (baca baris miliknya saja).
drop policy if exists "admins_self_read" on public.admins;
create policy "admins_self_read"
  on public.admins for select
  to authenticated
  using (email = auth.jwt() ->> 'email');

-- Helper: cek apakah pemanggil saat ini admin.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins a
    where a.email = auth.jwt() ->> 'email'
  );
$$;

-- >>> PENTING: tambahkan email admin pertama (ganti dengan email @ui.ac.id-mu) <<<
-- insert into public.admins (email, nama) values
--   ('namamu@ui.ac.id', 'Nama Kamu')
-- on conflict (email) do nothing;

-- 2) Konten proker (override detail /program-kerja/<id>) ----------
create table if not exists public.proker_konten (
  id                text primary key,            -- cocok dgn Proker.id di data.ts
  status            text check (status in ('Akan Datang','Pendaftaran Dibuka','Berjalan','Selesai')),
  deskripsi_lengkap text,
  tujuan            text[]  not null default '{}',
  tautan            jsonb   not null default '[]', -- [{label,url,utama}]
  galeri            text[]  not null default '{}', -- URL publik foto
  updated_at        timestamptz not null default now(),
  updated_by        text
);

alter table public.proker_konten enable row level security;

drop policy if exists "proker_konten_public_read" on public.proker_konten;
create policy "proker_konten_public_read"
  on public.proker_konten for select using (true);

drop policy if exists "proker_konten_admin_write" on public.proker_konten;
create policy "proker_konten_admin_write"
  on public.proker_konten for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3) Konten divisi (override detail /struktur/<slug>) -------------
create table if not exists public.divisi_konten (
  slug              text primary key,            -- cocok dgn Divisi.slug di data.ts
  foto_bph          text,                        -- 1 foto bersama BPH + deputi (kartu homepage)
  deskripsi_panjang text,
  tugas             text[]  not null default '{}',
  proker            jsonb   not null default '[]', -- [{judul,akronim,ringkas,galeri[]}]
  galeri            text[]  not null default '{}', -- foto pemanis di luar proker
  kontak            jsonb   not null default '{}', -- {"Nama":{linkedin,whatsapp,email,pengalaman[]}}
  updated_at        timestamptz not null default now(),
  updated_by        text
);

-- Jika tabel sudah ada sebelumnya, tambahkan kolom baru:
alter table public.divisi_konten
  add column if not exists kontak jsonb not null default '{}';
alter table public.divisi_konten
  add column if not exists foto_bph text;

alter table public.divisi_konten enable row level security;

drop policy if exists "divisi_konten_public_read" on public.divisi_konten;
create policy "divisi_konten_public_read"
  on public.divisi_konten for select using (true);

drop policy if exists "divisi_konten_admin_write" on public.divisi_konten;
create policy "divisi_konten_admin_write"
  on public.divisi_konten for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4) Storage bucket untuk foto konten ----------------------------
insert into storage.buckets (id, name, public)
values ('konten-media', 'konten-media', true)
on conflict (id) do nothing;

drop policy if exists "konten_media_public_read" on storage.objects;
create policy "konten_media_public_read"
  on storage.objects for select
  using (bucket_id = 'konten-media');

drop policy if exists "konten_media_admin_write" on storage.objects;
create policy "konten_media_admin_write"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'konten-media' and public.is_admin());

drop policy if exists "konten_media_admin_delete" on storage.objects;
create policy "konten_media_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'konten-media' and public.is_admin());
