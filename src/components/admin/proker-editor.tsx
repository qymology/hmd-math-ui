"use client";

import { useEffect, useState } from "react";
import { supabase, type ProkerTautanDb, type ProkerStatusDb } from "@/lib/supabase";
import { prokerUnggulan } from "@/lib/data";
import { useAuth } from "@/lib/auth-context";
import { ImageUploader } from "@/components/admin/image-uploader";
import { StringListEditor } from "@/components/admin/string-list-editor";

const STATUS: ProkerStatusDb[] = [
  "Akan Datang",
  "Pendaftaran Dibuka",
  "Berjalan",
  "Selesai",
];

type Form = {
  status: ProkerStatusDb | "";
  deskripsi_lengkap: string;
  tujuan: string[];
  tautan: ProkerTautanDb[];
  galeri: string[];
};

const KOSONG: Form = {
  status: "",
  deskripsi_lengkap: "",
  tujuan: [],
  tautan: [],
  galeri: [],
};

export function ProkerEditor() {
  const { email } = useAuth();
  const [id, setId] = useState(prokerUnggulan[0]?.id ?? "");
  const [form, setForm] = useState<Form>(KOSONG);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const proker = prokerUnggulan.find((p) => p.id === id);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setMsg(null);
    (async () => {
      const { data } = await supabase
        .from("proker_konten")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      setForm(
        data
          ? {
              status: data.status ?? "",
              deskripsi_lengkap: data.deskripsi_lengkap ?? "",
              tujuan: data.tujuan ?? [],
              tautan: data.tautan ?? [],
              galeri: data.galeri ?? [],
            }
          : KOSONG,
      );
      setLoading(false);
    })();
  }, [id]);

  async function simpan() {
    setSaving(true);
    setMsg(null);
    const { error } = await supabase.from("proker_konten").upsert({
      id,
      status: form.status || null,
      deskripsi_lengkap: form.deskripsi_lengkap || null,
      tujuan: form.tujuan.filter(Boolean),
      tautan: form.tautan.filter((t) => t.label && t.url),
      galeri: form.galeri,
      updated_by: email,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    setMsg(error ? `Gagal: ${error.message}` : "Tersimpan ✓");
  }

  return (
    <div>
      {/* Pilih proker */}
      <label className="block text-sm font-semibold text-muted">
        Pilih program kerja
      </label>
      <select
        className="inp mt-2"
        value={id}
        onChange={(e) => setId(e.target.value)}
      >
        {prokerUnggulan.map((p) => (
          <option key={p.id} value={p.id}>
            {p.judul} — {p.divisi}
          </option>
        ))}
      </select>

      {proker && (
        <p className="mt-2 text-xs text-muted">
          Default dari Grand Design: {proker.ringkas}
        </p>
      )}

      {loading ? (
        <p className="mt-8 text-sm text-muted">Memuat…</p>
      ) : (
        <div className="mt-8 space-y-7">
          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-muted">
              Status
            </label>
            <select
              className="inp mt-2"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as ProkerStatusDb | "" })
              }
            >
              <option value="">— belum ditentukan —</option>
              {STATUS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Deskripsi lengkap */}
          <div>
            <label className="block text-sm font-semibold text-muted">
              Deskripsi lengkap
            </label>
            <textarea
              className="inp mt-2 min-h-32"
              value={form.deskripsi_lengkap}
              placeholder="Penjelasan panjang proker…"
              onChange={(e) =>
                setForm({ ...form, deskripsi_lengkap: e.target.value })
              }
            />
          </div>

          {/* Tujuan */}
          <div>
            <label className="block text-sm font-semibold text-muted">
              Tujuan
            </label>
            <div className="mt-2">
              <StringListEditor
                value={form.tujuan}
                onChange={(v) => setForm({ ...form, tujuan: v })}
                placeholder="Tujuan kegiatan…"
              />
            </div>
          </div>

          {/* Tautan */}
          <div>
            <label className="block text-sm font-semibold text-muted">
              Tautan (pendaftaran, info, dokumentasi)
            </label>
            <div className="mt-2 space-y-2">
              {form.tautan.map((t, i) => (
                <div
                  key={i}
                  className="grid gap-2 rounded-xl border border-border bg-surface-2 p-3 sm:grid-cols-[1fr_1.4fr_auto_auto]"
                >
                  <input
                    className="inp"
                    placeholder="Label (mis. Daftar Sekarang)"
                    value={t.label}
                    onChange={(e) => {
                      const next = [...form.tautan];
                      next[i] = { ...t, label: e.target.value };
                      setForm({ ...form, tautan: next });
                    }}
                  />
                  <input
                    className="inp"
                    placeholder="https://…"
                    value={t.url}
                    onChange={(e) => {
                      const next = [...form.tautan];
                      next[i] = { ...t, url: e.target.value };
                      setForm({ ...form, tautan: next });
                    }}
                  />
                  <label className="flex items-center gap-2 px-2 text-xs text-muted">
                    <input
                      type="checkbox"
                      checked={!!t.utama}
                      onChange={(e) => {
                        const next = [...form.tautan];
                        next[i] = { ...t, utama: e.target.checked };
                        setForm({ ...form, tautan: next });
                      }}
                    />
                    Utama
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        tautan: form.tautan.filter((_, j) => j !== i),
                      })
                    }
                    className="rounded-xl border border-border px-3 text-sm text-muted hover:text-fg"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    tautan: [...form.tautan, { label: "", url: "", utama: false }],
                  })
                }
                className="text-sm font-semibold text-accent"
              >
                + Tambah tautan
              </button>
            </div>
          </div>

          {/* Galeri */}
          <div>
            <label className="block text-sm font-semibold text-muted">
              Dokumentasi / foto
            </label>
            <div className="mt-2">
              <ImageUploader
                value={form.galeri}
                onChange={(v) => setForm({ ...form, galeri: v })}
                folder={`proker/${id}`}
              />
            </div>
          </div>

          {/* Simpan */}
          <div className="flex items-center gap-4 border-t border-border pt-6">
            <button
              type="button"
              onClick={simpan}
              disabled={saving}
              className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03] disabled:opacity-60"
            >
              {saving ? "Menyimpan…" : "Simpan"}
            </button>
            {msg && <span className="text-sm text-muted">{msg}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
