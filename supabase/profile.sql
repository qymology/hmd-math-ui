-- Profil kuliah + jadwal mahasiswa Matematika UI.
-- Privat per user: tiap orang cuma bisa lihat/ubah datanya sendiri.
-- Aman dijalankan berulang (idempotent) di Supabase SQL Editor.

-- ── Profil ──────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  nama text,
  prodi text check (prodi in ('S1 Matematika', 'S1 Statistika', 'S1 Aktuaria')),
  angkatan int,
  semester int check (semester between 1 and 14),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert to authenticated
  with check (
    auth.uid() = id
    and (auth.jwt() ->> 'email') ilike '%ui.ac.id'
  );

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ── Jadwal kuliah ───────────────────────────────────────
create table if not exists public.jadwal (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  mata_kuliah text not null,
  kode_mk text,
  dosen text,
  hari text check (hari in ('Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu')),
  jam_mulai time,
  jam_selesai time,
  ruang text,
  sks int,
  created_at timestamptz default now()
);

create index if not exists jadwal_user_idx on public.jadwal (user_id);

alter table public.jadwal enable row level security;

drop policy if exists "jadwal_select_own" on public.jadwal;
create policy "jadwal_select_own"
  on public.jadwal for select
  using (auth.uid() = user_id);

drop policy if exists "jadwal_insert_own" on public.jadwal;
create policy "jadwal_insert_own"
  on public.jadwal for insert to authenticated
  with check (
    auth.uid() = user_id
    and (auth.jwt() ->> 'email') ilike '%ui.ac.id'
  );

drop policy if exists "jadwal_update_own" on public.jadwal;
create policy "jadwal_update_own"
  on public.jadwal for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "jadwal_delete_own" on public.jadwal;
create policy "jadwal_delete_own"
  on public.jadwal for delete to authenticated
  using (auth.uid() = user_id);
