"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const SEMESTER = ["Ganjil", "Genap"] as const;
const JENIS = ["UTS", "UAS", "Kuis", "Latihan"] as const;
const MAX_MB = 15;

const inputCls =
  "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent/60";

export function UploadSoalForm() {
  const router = useRouter();
  const tahunIni = new Date().getFullYear();

  const [mataKuliah, setMataKuliah] = useState("");
  const [kodeMk, setKodeMk] = useState("");
  const [tahun, setTahun] = useState(String(tahunIni));
  const [semester, setSemester] = useState<(typeof SEMESTER)[number]>("Ganjil");
  const [jenis, setJenis] = useState<(typeof JENIS)[number]>("UTS");
  const [dosen, setDosen] = useState("");
  const [topik, setTopik] = useState("");
  const [adaKunci, setAdaKunci] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function pickFile(f: File | null) {
    setError(null);
    if (!f) return setFile(null);
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (ext !== "pdf" && ext !== "png") {
      setError("File harus PDF atau PNG.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`Ukuran file maksimal ${MAX_MB} MB.`);
      return;
    }
    setFile(f);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("Pilih file PDF atau PNG dulu.");
      return;
    }
    setBusy(true);
    try {
      const { data: u } = await supabase.auth.getUser();
      const user = u.user;
      if (!user) throw new Error("Sesi habis. Silakan masuk lagi.");

      const ext = file.name.split(".").pop()!.toLowerCase();
      const path = `${tahun}/${crypto.randomUUID()}.${ext}`;

      const up = await supabase.storage
        .from("soal-files")
        .upload(path, file, { contentType: file.type, upsert: false });
      if (up.error) throw up.error;

      const ins = await supabase.from("soal").insert({
        mata_kuliah: mataKuliah.trim(),
        kode_mk: kodeMk.trim() || null,
        tahun: tahun ? Number(tahun) : null,
        semester,
        jenis,
        dosen: dosen.trim() || null,
        topik: topik
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        ada_kunci: adaKunci,
        file_path: path,
        file_type: ext,
        uploader_id: user.id,
        uploader_email: user.email,
      });
      if (ins.error) {
        // bersihkan file kalau insert gagal
        await supabase.storage.from("soal-files").remove([path]);
        throw ins.error;
      }
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah soal.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-accent/40 bg-accent/10 p-8 text-center">
        <h3 className="font-display text-xl font-bold text-accent">
          Soal berhasil ditambahkan
        </h3>
        <p className="mt-2 text-sm text-fg/90">
          Terima kasih sudah berkontribusi! Soal kamu langsung tayang di
          Database Radian.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => router.push("/database-radian")}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02]"
          >
            Lihat di Database Radian
          </button>
          <button
            onClick={() => {
              setDone(false);
              setMataKuliah("");
              setKodeMk("");
              setDosen("");
              setTopik("");
              setAdaKunci(false);
              setFile(null);
            }}
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-surface-2"
          >
            Tambah soal lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Mata Kuliah" required>
          <input
            value={mataKuliah}
            onChange={(e) => setMataKuliah(e.target.value)}
            required
            placeholder="mis. Kalkulus 1"
            className={inputCls}
          />
        </Field>
        <Field label="Kode MK">
          <input
            value={kodeMk}
            onChange={(e) => setKodeMk(e.target.value)}
            placeholder="mis. SCMA601101"
            className={inputCls}
          />
        </Field>
        <Field label="Tahun">
          <input
            type="number"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            min={2000}
            max={tahunIni + 1}
            className={inputCls}
          />
        </Field>
        <Field label="Dosen">
          <input
            value={dosen}
            onChange={(e) => setDosen(e.target.value)}
            placeholder="mis. Dr. Andi"
            className={inputCls}
          />
        </Field>
        <Field label="Semester">
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value as typeof semester)}
            className={inputCls}
          >
            {SEMESTER.map((s) => (
              <option key={s} value={s} className="bg-surface-2">
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Jenis">
          <select
            value={jenis}
            onChange={(e) => setJenis(e.target.value as typeof jenis)}
            className={inputCls}
          >
            {JENIS.map((j) => (
              <option key={j} value={j} className="bg-surface-2">
                {j}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Topik (pisahkan dengan koma)">
        <input
          value={topik}
          onChange={(e) => setTopik(e.target.value)}
          placeholder="mis. Limit, Turunan"
          className={inputCls}
        />
      </Field>

      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={adaKunci}
          onChange={(e) => setAdaKunci(e.target.checked)}
          className="h-4 w-4 accent-[#e3b657]"
        />
        <span className="text-fg/90">File ini menyertakan kunci jawaban</span>
      </label>

      <Field label="File soal (PDF atau PNG, maks 15 MB)" required>
        <input
          type="file"
          accept=".pdf,.png,application/pdf,image/png"
          onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-5 file:py-2.5 file:text-sm file:font-semibold file:text-[#2a0d0d] hover:file:opacity-90"
        />
        {file && (
          <p className="mt-2 text-xs text-muted">
            Dipilih: <span className="text-fg">{file.name}</span> (
            {(file.size / 1024 / 1024).toFixed(1)} MB)
          </p>
        )}
      </Field>

      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {busy ? "Mengunggah…" : "Tambahkan Soal"}
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-medium tracking-wide text-muted">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
