import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Email UI yang diizinkan upload: apa pun yang diakhiri "ui.ac.id"
// (mis. @ui.ac.id, @office.ui.ac.id, @students.ui.ac.id).
export const ALLOWED_EMAIL_SUFFIX = "ui.ac.id";

export function isUiEmail(email?: string | null): boolean {
  return !!email && email.toLowerCase().trim().endsWith(ALLOWED_EMAIL_SUFFIX);
}

// Akun resmi himpunan yang boleh login meski bukan email UI.
// (Fitur khusus mahasiswa — jadwal, upload soal — tetap terkunci email UI
// oleh RLS di database; akses admin diatur lewat tabel `admins`.)
export const EXTRA_LOGIN_EMAILS = ["bersatudobraklimitasi@gmail.com"];

export function isAllowedLoginEmail(email?: string | null): boolean {
  const e = (email ?? "").toLowerCase().trim();
  return isUiEmail(e) || EXTRA_LOGIN_EMAILS.includes(e);
}

export const supabase = createClient(url, anonKey);

export const PRODI_LIST = [
  "S1 Matematika",
  "S1 Statistika",
  "S1 Aktuaria",
] as const;
export type Prodi = (typeof PRODI_LIST)[number];

export const HARI_LIST = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
] as const;
export type Hari = (typeof HARI_LIST)[number];

export type ProfileRow = {
  id: string;
  email: string | null;
  nama: string | null;
  prodi: Prodi | null;
  angkatan: number | null;
  semester: number | null;
  updated_at: string;
};

export type JadwalRow = {
  id: string;
  user_id: string;
  mata_kuliah: string;
  kode_mk: string | null;
  dosen: string | null;
  hari: Hari | null;
  jam_mulai: string | null;
  jam_selesai: string | null;
  ruang: string | null;
  sks: number | null;
  created_at: string;
};

export type ProkerStatusDb =
  | "Akan Datang"
  | "Pendaftaran Dibuka"
  | "Berjalan"
  | "Selesai";

export type ProkerTautanDb = { label: string; url: string; utama?: boolean };

export type ProkerKontenRow = {
  id: string;
  status: ProkerStatusDb | null;
  deskripsi_lengkap: string | null;
  tujuan: string[];
  tautan: ProkerTautanDb[];
  galeri: string[];
  updated_at: string;
  updated_by: string | null;
};

export type DivisiProkerDb = {
  judul: string;
  akronim?: string;
  ringkas: string;
  galeri?: string[]; // foto kegiatan khusus proker ini
};

// Kontak/profil tiap orang (kepala, deputi, staf) — diisi lewat /admin.
export type KontakPersonDb = {
  linkedin?: string;
  whatsapp?: string;
  email?: string;
  pengalaman?: string[];
};

export type DivisiKontenRow = {
  slug: string;
  foto_bph: string | null;
  deskripsi_panjang: string | null;
  tugas: string[];
  proker: DivisiProkerDb[];
  galeri: string[];
  kontak: Record<string, KontakPersonDb>;
  updated_at: string;
  updated_by: string | null;
};

export const KONTEN_BUCKET = "konten-media";

export type SoalRow = {
  id: string;
  mata_kuliah: string;
  kode_mk: string | null;
  tahun: number | null;
  semester: "Ganjil" | "Genap" | null;
  jenis: "UTS" | "UAS" | "Kuis" | "Latihan" | null;
  dosen: string | null;
  topik: string[];
  ada_kunci: boolean;
  file_path: string;
  file_type: "pdf" | "png" | null;
  uploader_email: string | null;
  created_at: string;
};
