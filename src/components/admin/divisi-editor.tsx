"use client";

import { useEffect, useMemo, useState } from "react";
import {
  supabase,
  type DivisiProkerDb,
  type KontakPersonDb,
} from "@/lib/supabase";
import { divisi } from "@/lib/data";
import { useAuth } from "@/lib/auth-context";
import { ImageUploader } from "@/components/admin/image-uploader";
import { StringListEditor } from "@/components/admin/string-list-editor";

type Form = {
  foto_bph: string;
  deskripsi_panjang: string;
  tugas: string[];
  proker: DivisiProkerDb[];
  galeri: string[];
  kontak: Record<string, KontakPersonDb>;
};

const KOSONG: Form = {
  foto_bph: "",
  deskripsi_panjang: "",
  tugas: [],
  proker: [],
  galeri: [],
  kontak: {},
};

export function DivisiEditor() {
  const { email } = useAuth();
  const [slug, setSlug] = useState(divisi[0]?.slug ?? "");
  const [form, setForm] = useState<Form>(KOSONG);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const unit = divisi.find((d) => d.slug === slug);

  // Daftar orang (kepala, deputi, staf) untuk editor kontak.
  const orang = useMemo(() => {
    if (!unit) return [] as { nama: string; peran: string }[];
    const list: { nama: string; peran: string }[] = [];
    if (unit.kepala) list.push({ nama: unit.kepala, peran: "Kepala" });
    unit.deputi?.forEach((d) => list.push({ nama: d.nama, peran: d.peran }));
    unit.staf?.forEach((s) =>
      list.push({ nama: s.nama, peran: `Staf · ${s.prodi} ${s.angkatan}` }),
    );
    return list;
  }, [unit]);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setMsg(null);
    (async () => {
      const { data } = await supabase
        .from("divisi_konten")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      setForm(
        data
          ? {
              foto_bph: data.foto_bph ?? "",
              deskripsi_panjang: data.deskripsi_panjang ?? "",
              tugas: data.tugas ?? [],
              proker: data.proker ?? [],
              galeri: data.galeri ?? [],
              kontak: data.kontak ?? {},
            }
          : KOSONG,
      );
      setLoading(false);
    })();
  }, [slug]);

  function setKontak(nama: string, patch: Partial<KontakPersonDb>) {
    setForm((f) => ({
      ...f,
      kontak: { ...f.kontak, [nama]: { ...f.kontak[nama], ...patch } },
    }));
  }

  async function simpan() {
    setSaving(true);
    setMsg(null);
    // bersihkan kontak kosong
    const kontakBersih: Record<string, KontakPersonDb> = {};
    for (const [nama, k] of Object.entries(form.kontak)) {
      const pengalaman = (k.pengalaman ?? []).filter(Boolean);
      const bersih: KontakPersonDb = {
        linkedin: k.linkedin?.trim() || undefined,
        whatsapp: k.whatsapp?.trim() || undefined,
        email: k.email?.trim() || undefined,
        pengalaman: pengalaman.length ? pengalaman : undefined,
      };
      if (
        bersih.linkedin ||
        bersih.whatsapp ||
        bersih.email ||
        bersih.pengalaman
      )
        kontakBersih[nama] = bersih;
    }

    const { error } = await supabase.from("divisi_konten").upsert({
      slug,
      foto_bph: form.foto_bph || null,
      deskripsi_panjang: form.deskripsi_panjang || null,
      tugas: form.tugas.filter(Boolean),
      proker: form.proker.filter((p) => p.judul),
      galeri: form.galeri,
      kontak: kontakBersih,
      updated_by: email,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    setMsg(error ? `Gagal: ${error.message}` : "Tersimpan ✓");
  }

  return (
    <div>
      <label className="block text-sm font-semibold text-muted">
        Pilih departemen / biro
      </label>
      <select
        className="inp mt-2"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
      >
        {divisi.map((d) => (
          <option key={d.slug} value={d.slug}>
            {d.nama} — {d.tipe}
          </option>
        ))}
      </select>

      {unit && <p className="mt-2 text-xs text-muted">{unit.deskripsi}</p>}

      {loading ? (
        <p className="mt-8 text-sm text-muted">Memuat…</p>
      ) : (
        <div className="mt-8 space-y-10">
          {/* 0. Foto bersama BPH & Deputi */}
          <section>
            <h3 className="font-display text-sm font-bold text-accent">
              Foto BPH &amp; Deputi (foto bersama)
            </h3>
            <p className="mt-1 text-xs text-muted">
              1 foto berisi BPH + deputi bareng. Tampil di kartu departemen/biro
              di halaman utama. Disaranin foto landscape.
            </p>
            <div className="mt-3 max-w-md">
              <ImageUploader
                value={form.foto_bph ? [form.foto_bph] : []}
                onChange={(v) =>
                  setForm({
                    ...form,
                    foto_bph: v.length ? v[v.length - 1] : "",
                  })
                }
                folder={`divisi/${slug}/bph`}
              />
            </div>
          </section>

          {/* 1. Deskripsi panjang */}
          <section>
            <h3 className="font-display text-sm font-bold text-accent">
              1 · Deskripsi divisi
            </h3>
            <label className="mt-3 block text-sm font-semibold text-muted">
              Tentang divisi (deskripsi panjang)
            </label>
            <textarea
              className="inp mt-2 min-h-32"
              value={form.deskripsi_panjang}
              placeholder="Penjelasan peran & tujuan divisi…"
              onChange={(e) =>
                setForm({ ...form, deskripsi_panjang: e.target.value })
              }
            />
          </section>

          {/* 2. Tugas & fungsi */}
          <section>
            <h3 className="font-display text-sm font-bold text-accent">
              2 · Tugas &amp; fungsi
            </h3>
            <div className="mt-3">
              <StringListEditor
                value={form.tugas}
                onChange={(v) => setForm({ ...form, tugas: v })}
                placeholder="Tugas / fungsi divisi…"
              />
            </div>
          </section>

          {/* 3. Program kerja (+ foto per proker) */}
          <section>
            <h3 className="font-display text-sm font-bold text-accent">
              3 · Program kerja &amp; foto kegiatannya
            </h3>
            <p className="mt-1 text-xs text-muted">
              Tiap proker punya deskripsi dan foto kegiatannya sendiri.
            </p>
            <div className="mt-3 space-y-4">
              {form.proker.map((p, i) => (
                <div
                  key={i}
                  className="space-y-3 rounded-xl border border-border bg-surface p-4"
                >
                  <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr_auto]">
                    <input
                      className="inp"
                      placeholder="Judul proker"
                      value={p.judul}
                      onChange={(e) => {
                        const next = [...form.proker];
                        next[i] = { ...p, judul: e.target.value };
                        setForm({ ...form, proker: next });
                      }}
                    />
                    <input
                      className="inp"
                      placeholder="Akronim (opsional)"
                      value={p.akronim ?? ""}
                      onChange={(e) => {
                        const next = [...form.proker];
                        next[i] = { ...p, akronim: e.target.value };
                        setForm({ ...form, proker: next });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          proker: form.proker.filter((_, j) => j !== i),
                        })
                      }
                      className="rounded-xl border border-border px-3 text-sm text-muted hover:text-fg"
                    >
                      ✕
                    </button>
                  </div>
                  <textarea
                    className="inp min-h-20"
                    placeholder="Ringkasan proker…"
                    value={p.ringkas}
                    onChange={(e) => {
                      const next = [...form.proker];
                      next[i] = { ...p, ringkas: e.target.value };
                      setForm({ ...form, proker: next });
                    }}
                  />
                  <div>
                    <span className="block text-xs font-semibold text-muted">
                      Foto kegiatan proker ini
                    </span>
                    <div className="mt-2">
                      <ImageUploader
                        value={p.galeri ?? []}
                        onChange={(v) => {
                          const next = [...form.proker];
                          next[i] = { ...p, galeri: v };
                          setForm({ ...form, proker: next });
                        }}
                        folder={`divisi/${slug}/proker/${i}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    proker: [
                      ...form.proker,
                      { judul: "", akronim: "", ringkas: "", galeri: [] },
                    ],
                  })
                }
                className="text-sm font-semibold text-accent"
              >
                + Tambah proker
              </button>
            </div>
          </section>

          {/* 4. Kontak per orang */}
          <section>
            <h3 className="font-display text-sm font-bold text-accent">
              4 · Detail pengurus (LinkedIn, WhatsApp, email, pengalaman)
            </h3>
            {orang.length === 0 ? (
              <p className="mt-2 text-xs text-muted">
                Belum ada data pengurus untuk divisi ini.
              </p>
            ) : (
              <div className="mt-3 space-y-4">
                {orang.map((o) => {
                  const k = form.kontak[o.nama] ?? {};
                  return (
                    <div
                      key={o.nama}
                      className="space-y-2 rounded-xl border border-border bg-surface p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold">{o.nama}</span>
                        <span className="text-xs text-muted">{o.peran}</span>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3">
                        <input
                          className="inp"
                          placeholder="URL LinkedIn"
                          value={k.linkedin ?? ""}
                          onChange={(e) =>
                            setKontak(o.nama, { linkedin: e.target.value })
                          }
                        />
                        <input
                          className="inp"
                          placeholder="WhatsApp (mis. 62812…)"
                          value={k.whatsapp ?? ""}
                          onChange={(e) =>
                            setKontak(o.nama, { whatsapp: e.target.value })
                          }
                        />
                        <input
                          className="inp"
                          placeholder="Email"
                          value={k.email ?? ""}
                          onChange={(e) =>
                            setKontak(o.nama, { email: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-muted">
                          Pengalaman
                        </span>
                        <div className="mt-2">
                          <StringListEditor
                            value={k.pengalaman ?? []}
                            onChange={(v) =>
                              setKontak(o.nama, { pengalaman: v })
                            }
                            placeholder="Riwayat pengalaman / jabatan…"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 5. Foto-foto pemanis */}
          <section>
            <h3 className="font-display text-sm font-bold text-accent">
              5 · Foto-foto (pemanis)
            </h3>
            <p className="mt-1 text-xs text-muted">
              Tampil sebagai background bergerak (horizontal) di bagian atas
              halaman divisi. Pakai foto landscape biar makin keren.
            </p>
            <div className="mt-3">
              <ImageUploader
                value={form.galeri}
                onChange={(v) => setForm({ ...form, galeri: v })}
                folder={`divisi/${slug}/pemanis`}
              />
            </div>
          </section>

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
