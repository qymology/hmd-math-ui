"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase, type SoalRow } from "@/lib/supabase";
import { SoalCard, type SoalView } from "@/components/soal-card";

const ALL = "Semua";

function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

function toView(r: SoalRow): SoalView {
  return {
    id: r.id,
    mataKuliah: r.mata_kuliah,
    kodeMK: r.kode_mk ?? "",
    tahun: r.tahun ?? 0,
    semester: r.semester ?? "Ganjil",
    jenis: r.jenis ?? "Latihan",
    dosen: r.dosen ?? "",
    adaKunci: r.ada_kunci,
    topik: r.topik ?? [],
  };
}

export function BankSoalBrowser() {
  const [rows, setRows] = useState<SoalView[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [mk, setMk] = useState(ALL);
  const [jenis, setJenis] = useState(ALL);
  const [tahun, setTahun] = useState(ALL);
  const [kunciOnly, setKunciOnly] = useState(false);

  useEffect(() => {
    let aktif = true;
    supabase
      .from("soal")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!aktif) return;
        if (error) setLoadError(error.message);
        else setRows((data as SoalRow[]).map(toView));
        setLoading(false);
      });
    return () => {
      aktif = false;
    };
  }, []);

  const mataKuliahList = useMemo(
    () => [ALL, ...unique(rows.map((s) => s.mataKuliah)).sort()],
    [rows]
  );
  const jenisList = [ALL, "UTS", "UAS", "Kuis", "Latihan"];
  const tahunList = useMemo(
    () =>
      [
        ALL,
        ...unique(rows.map((s) => String(s.tahun)))
          .filter((t) => t !== "0")
          .sort()
          .reverse(),
      ],
    [rows]
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return rows.filter((s) => {
      if (mk !== ALL && s.mataKuliah !== mk) return false;
      if (jenis !== ALL && s.jenis !== jenis) return false;
      if (tahun !== ALL && String(s.tahun) !== tahun) return false;
      if (kunciOnly && !s.adaKunci) return false;
      if (term) {
        const hay =
          `${s.mataKuliah} ${s.kodeMK} ${s.dosen} ${s.topik.join(" ")}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [rows, q, mk, jenis, tahun, kunciOnly]);

  const reset = () => {
    setQ("");
    setMk(ALL);
    setJenis(ALL);
    setTahun(ALL);
    setKunciOnly(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* Sidebar filter */}
      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold">Filter</h2>
            <button
              onClick={reset}
              className="text-xs text-muted hover:text-accent"
            >
              Reset
            </button>
          </div>

          <Field label="Mata Kuliah">
            <Select value={mk} onChange={setMk} options={mataKuliahList} />
          </Field>
          <Field label="Jenis">
            <Select value={jenis} onChange={setJenis} options={jenisList} />
          </Field>
          <Field label="Tahun">
            <Select value={tahun} onChange={setTahun} options={tahunList} />
          </Field>

          <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={kunciOnly}
              onChange={(e) => setKunciOnly(e.target.checked)}
              className="h-4 w-4 accent-[#e3b657]"
            />
            <span className="text-fg/90">Hanya yang ada kunci jawaban</span>
          </label>
        </div>
      </aside>

      {/* Results */}
      <div>
        <div className="relative">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari mata kuliah, dosen, atau topik…"
            className="w-full rounded-full border border-border bg-surface px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent/60"
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span>
            <span className="font-semibold text-fg">{filtered.length}</span> soal
            ditemukan
          </span>
        </div>

        {loading ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border py-20 text-center text-muted">
            Memuat soal…
          </div>
        ) : loadError ? (
          <div className="mt-12 rounded-2xl border border-dashed border-red-500/40 py-20 text-center text-sm text-red-300">
            Gagal memuat data: {loadError}
          </div>
        ) : rows.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border py-20 text-center">
            <p className="text-muted">Belum ada soal di arsip.</p>
            <Link
              href="/kontribusi"
              className="mt-4 inline-block rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03]"
            >
              Jadi yang pertama menambahkan
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-border py-20 text-center text-muted">
            Tidak ada soal yang cocok. Coba ubah filter.
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((s) => (
              <SoalCard key={s.id} soal={s} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5">
      <label className="text-xs font-medium tracking-wide text-muted">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent/60"
    >
      {options.map((o) => (
        <option key={o} value={o} className="bg-surface-2">
          {o}
        </option>
      ))}
    </select>
  );
}
