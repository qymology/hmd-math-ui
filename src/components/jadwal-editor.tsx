"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase, HARI_LIST, type JadwalRow, type Hari } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import { JadwalGrid } from "@/components/jadwal-grid";

const HARI_INI: Hari | null = (() => {
  const map: Record<number, Hari> = {
    1: "Senin",
    2: "Selasa",
    3: "Rabu",
    4: "Kamis",
    5: "Jumat",
    6: "Sabtu",
  };
  return map[new Date().getDay()] ?? null;
})();

function jamRange(r: JadwalRow): string {
  const f = (t: string | null) => (t ? t.slice(0, 5) : "");
  if (!r.jam_mulai && !r.jam_selesai) return "";
  return [f(r.jam_mulai), f(r.jam_selesai)].filter(Boolean).join("–");
}

export function JadwalEditor() {
  const { session } = useAuth();
  const userId = session?.user?.id;

  const [rows, setRows] = useState<JadwalRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const [form, setForm] = useState({
    mata_kuliah: "",
    kode_mk: "",
    dosen: "",
    hari: "" as Hari | "",
    jam_mulai: "",
    jam_selesai: "",
    ruang: "",
    sks: "",
  });

  useEffect(() => {
    if (!userId) return;
    let aktif = true;
    supabase
      .from("jadwal")
      .select("*")
      .eq("user_id", userId)
      .order("hari", { ascending: true })
      .order("jam_mulai", { ascending: true })
      .then(({ data, error }) => {
        if (!aktif) return;
        if (error) setError(error.message);
        else setRows((data as JadwalRow[]) ?? []);
        setLoading(false);
      });
    return () => {
      aktif = false;
    };
  }, [userId]);

  const byHari = useMemo(() => {
    const g: Record<string, JadwalRow[]> = {};
    for (const h of HARI_LIST) g[h] = [];
    const lain: JadwalRow[] = [];
    for (const r of rows) {
      if (r.hari && g[r.hari]) g[r.hari].push(r);
      else lain.push(r);
    }
    return { g, lain };
  }, [rows]);

  const kelasHariIni = HARI_INI ? byHari.g[HARI_INI] ?? [] : [];

  async function tambah(e: React.FormEvent) {
    e.preventDefault();
    if (!userId || !form.mata_kuliah.trim()) return;
    setError(null);
    setAdding(true);
    const { data, error } = await supabase
      .from("jadwal")
      .insert({
        user_id: userId,
        mata_kuliah: form.mata_kuliah.trim(),
        kode_mk: form.kode_mk.trim() || null,
        dosen: form.dosen.trim() || null,
        hari: form.hari || null,
        jam_mulai: form.jam_mulai || null,
        jam_selesai: form.jam_selesai || null,
        ruang: form.ruang.trim() || null,
        sks: form.sks ? Number(form.sks) : null,
      })
      .select()
      .single();
    setAdding(false);
    if (error) {
      setError(error.message);
      return;
    }
    setRows((prev) => [...prev, data as JadwalRow]);
    setForm({
      mata_kuliah: "",
      kode_mk: "",
      dosen: "",
      hari: "",
      jam_mulai: "",
      jam_selesai: "",
      ruang: "",
      sks: "",
    });
  }

  async function hapus(id: string) {
    const before = rows;
    setRows((prev) => prev.filter((r) => r.id !== id));
    const { error } = await supabase.from("jadwal").delete().eq("id", id);
    if (error) {
      setError(error.message);
      setRows(before);
    }
  }

  const totalSks = rows.reduce((s, r) => s + (r.sks ?? 0), 0);

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
        Memuat jadwal…
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display text-lg font-bold">Jadwal Kuliah</h2>
          <p className="mt-1 text-sm text-muted">
            {rows.length} mata kuliah
            {totalSks > 0 ? ` · ${totalSks} SKS` : ""}
          </p>
        </div>
      </div>

      {/* Kelas hari ini */}
      {HARI_INI && (
        <div className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-4">
          <p className="text-xs font-semibold tracking-wide text-accent">
            KELAS HARI INI · {HARI_INI.toUpperCase()}
          </p>
          {kelasHariIni.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Nggak ada kelas. 🎉</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {kelasHariIni.map((r) => (
                <li key={r.id} className="flex items-center gap-3 text-sm">
                  <span className="w-24 shrink-0 font-mono text-xs text-muted">
                    {jamRange(r) || "—"}
                  </span>
                  <span className="font-medium">{r.mata_kuliah}</span>
                  {r.ruang && (
                    <span className="text-xs text-muted">· {r.ruang}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Grid mingguan */}
      {rows.length === 0 ? (
        <p className="mt-6 text-sm text-muted">
          Belum ada mata kuliah. Tambah di bawah ini.
        </p>
      ) : (
        <div className="mt-6">
          <JadwalGrid rows={rows} onHapus={hapus} />
        </div>
      )}

      {/* Form tambah */}
      <form
        onSubmit={tambah}
        className="mt-6 border-t border-border pt-5"
      >
        <h3 className="text-sm font-semibold">Tambah mata kuliah</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input
            value={form.mata_kuliah}
            onChange={(e) => setForm({ ...form, mata_kuliah: e.target.value })}
            required
            placeholder="Mata kuliah *"
            className="inp"
          />
          <input
            value={form.kode_mk}
            onChange={(e) => setForm({ ...form, kode_mk: e.target.value })}
            placeholder="Kode MK"
            className="inp"
          />
          <input
            value={form.dosen}
            onChange={(e) => setForm({ ...form, dosen: e.target.value })}
            placeholder="Dosen"
            className="inp"
          />
          <select
            value={form.hari}
            onChange={(e) => setForm({ ...form, hari: e.target.value as Hari | "" })}
            className="inp"
          >
            <option value="">Hari —</option>
            {HARI_LIST.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          <div className="flex gap-3">
            <input
              type="time"
              value={form.jam_mulai}
              onChange={(e) => setForm({ ...form, jam_mulai: e.target.value })}
              className="inp"
              aria-label="Jam mulai"
            />
            <input
              type="time"
              value={form.jam_selesai}
              onChange={(e) => setForm({ ...form, jam_selesai: e.target.value })}
              className="inp"
              aria-label="Jam selesai"
            />
          </div>
          <div className="flex gap-3">
            <input
              value={form.ruang}
              onChange={(e) => setForm({ ...form, ruang: e.target.value })}
              placeholder="Ruang"
              className="inp"
            />
            <input
              type="number"
              value={form.sks}
              onChange={(e) => setForm({ ...form, sks: e.target.value })}
              placeholder="SKS"
              min={0}
              max={12}
              className="inp w-24"
            />
          </div>
        </div>
        {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={adding}
          className="mt-4 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02] disabled:opacity-60"
        >
          {adding ? "Menambah…" : "+ Tambah"}
        </button>
      </form>
    </div>
  );
}

