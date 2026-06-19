"use client";

import { useEffect, useState } from "react";
import { supabase, PRODI_LIST, type ProfileRow, type Prodi } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";

export function ProfilForm() {
  const { session, email } = useAuth();
  const userId = session?.user?.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [nama, setNama] = useState("");
  const [prodi, setProdi] = useState<Prodi | "">("");
  const [angkatan, setAngkatan] = useState("");
  const [semester, setSemester] = useState("");

  useEffect(() => {
    if (!userId) return;
    let aktif = true;
    supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!aktif) return;
        const p = data as ProfileRow | null;
        if (p) {
          setNama(p.nama ?? "");
          setProdi((p.prodi ?? "") as Prodi | "");
          setAngkatan(p.angkatan ? String(p.angkatan) : "");
          setSemester(p.semester ? String(p.semester) : "");
        }
        setLoading(false);
      });
    return () => {
      aktif = false;
    };
  }, [userId]);

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return;
    setError(null);
    setSaved(false);
    setSaving(true);
    const { error } = await supabase.from("profiles").upsert({
      id: userId,
      email,
      nama: nama.trim() || null,
      prodi: prodi || null,
      angkatan: angkatan ? Number(angkatan) : null,
      semester: semester ? Number(semester) : null,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    if (error) setError(error.message);
    else setSaved(true);
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
        Memuat profil…
      </div>
    );
  }

  return (
    <form
      onSubmit={simpan}
      className="rounded-2xl border border-border bg-surface p-6"
    >
      <h2 className="font-display text-lg font-bold">Profil Kuliah</h2>
      <p className="mt-1 text-sm text-muted">
        Cuma kamu yang bisa lihat data ini.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Nama">
          <input
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Nama lengkap"
            className="inp"
          />
        </Field>
        <Field label="Program Studi">
          <select
            value={prodi}
            onChange={(e) => setProdi(e.target.value as Prodi | "")}
            className="inp"
          >
            <option value="">— pilih —</option>
            {PRODI_LIST.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Angkatan">
          <input
            type="number"
            value={angkatan}
            onChange={(e) => setAngkatan(e.target.value)}
            placeholder="2023"
            min={2000}
            max={2100}
            className="inp"
          />
        </Field>
        <Field label="Semester">
          <input
            type="number"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            placeholder="5"
            min={1}
            max={14}
            className="inp"
          />
        </Field>
      </div>

      {error && <p className="mt-4 text-xs text-red-400">{error}</p>}

      <div className="mt-5 flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02] disabled:opacity-60"
        >
          {saving ? "Menyimpan…" : "Simpan Profil"}
        </button>
        {saved && <span className="text-xs text-emerald-400">Tersimpan ✓</span>}
      </div>
    </form>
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
    <label className="block">
      <span className="text-xs font-medium tracking-wide text-muted">
        {label}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
