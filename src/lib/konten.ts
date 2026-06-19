// Penggabung konten: data statis (data.ts, version-controlled) + override dari
// Supabase (diisi lewat /admin). Aman dipakai sebelum migrasi dijalankan —
// jika tabel belum ada / error, kembalikan data statis apa adanya.
import { supabase } from "@/lib/supabase";
import type { ProkerKontenRow, DivisiKontenRow } from "@/lib/supabase";
import {
  prokerUnggulan,
  divisi,
  type Proker,
  type Divisi,
} from "@/lib/data";

async function fetchProkerKonten(): Promise<Map<string, ProkerKontenRow>> {
  const map = new Map<string, ProkerKontenRow>();
  try {
    const { data, error } = await supabase.from("proker_konten").select("*");
    if (error || !data) return map;
    for (const row of data as ProkerKontenRow[]) map.set(row.id, row);
  } catch {
    /* tabel belum ada — abaikan */
  }
  return map;
}

async function fetchDivisiKonten(): Promise<Map<string, DivisiKontenRow>> {
  const map = new Map<string, DivisiKontenRow>();
  try {
    const { data, error } = await supabase.from("divisi_konten").select("*");
    if (error || !data) return map;
    for (const row of data as DivisiKontenRow[]) map.set(row.slug, row);
  } catch {
    /* tabel belum ada — abaikan */
  }
  return map;
}

function mergeProker(base: Proker, row?: ProkerKontenRow): Proker {
  if (!row) return base;
  return {
    ...base,
    status: row.status ?? base.status,
    deskripsiLengkap: row.deskripsi_lengkap ?? base.deskripsiLengkap,
    tujuan: row.tujuan?.length ? row.tujuan : base.tujuan,
    tautan: row.tautan?.length ? row.tautan : base.tautan,
    galeri: row.galeri?.length ? row.galeri : base.galeri,
  };
}

function mergeDivisi(base: Divisi, row?: DivisiKontenRow): Divisi {
  if (!row) return base;
  return {
    ...base,
    fotoBph: row.foto_bph ?? base.fotoBph,
    deskripsiPanjang: row.deskripsi_panjang ?? base.deskripsiPanjang,
    tugas: row.tugas?.length ? row.tugas : base.tugas,
    proker: row.proker?.length ? row.proker : base.proker,
    galeri: row.galeri?.length ? row.galeri : base.galeri,
    kontak:
      row.kontak && Object.keys(row.kontak).length
        ? row.kontak
        : base.kontak,
  };
}

export async function getProkerWithKonten(id: string): Promise<Proker | undefined> {
  const base = prokerUnggulan.find((p) => p.id === id);
  if (!base) return undefined;
  const map = await fetchProkerKonten();
  return mergeProker(base, map.get(id));
}

export async function getAllProkerWithKonten(): Promise<Proker[]> {
  const map = await fetchProkerKonten();
  return prokerUnggulan.map((p) => mergeProker(p, map.get(p.id)));
}

export async function getDivisiWithKonten(slug: string): Promise<Divisi | undefined> {
  const base = divisi.find((d) => d.slug === slug);
  if (!base) return undefined;
  const map = await fetchDivisiKonten();
  return mergeDivisi(base, map.get(slug));
}

export async function getAllDivisiWithKonten(): Promise<Divisi[]> {
  const map = await fetchDivisiKonten();
  return divisi.map((d) => mergeDivisi(d, map.get(d.slug)));
}
