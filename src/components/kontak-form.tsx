"use client";

import { useState } from "react";

export function KontakForm({
  email,
  instagram,
}: {
  email?: string;
  instagram: string;
}) {
  const [nama, setNama] = useState("");
  const [pengirim, setPengirim] = useState("");
  const [pesan, setPesan] = useState("");

  const adaEmail = !!email && email.trim().length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!adaEmail) return;
    const subject = `Pesan dari ${nama || "Pengunjung"} — Website HMDM`;
    const body = `Nama: ${nama}\nEmail: ${pengirim}\n\n${pesan}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent/60";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-medium tracking-wide text-muted">
          Nama
        </label>
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
          placeholder="Nama kamu"
          className={`mt-2 ${inputCls}`}
        />
      </div>
      <div>
        <label className="text-xs font-medium tracking-wide text-muted">
          Email kamu
        </label>
        <input
          type="email"
          value={pengirim}
          onChange={(e) => setPengirim(e.target.value)}
          required
          placeholder="nama@email.com"
          className={`mt-2 ${inputCls}`}
        />
      </div>
      <div>
        <label className="text-xs font-medium tracking-wide text-muted">
          Pesan
        </label>
        <textarea
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          required
          rows={5}
          placeholder="Tulis pesanmu…"
          className={`mt-2 resize-y ${inputCls}`}
        />
      </div>

      {adaEmail ? (
        <button
          type="submit"
          className="w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02]"
        >
          Kirim Pesan
        </button>
      ) : (
        <div className="space-y-3">
          <p className="text-xs italic text-muted">
            Email himpunan belum tersedia. Sementara ini, hubungi kami lewat
            Instagram.
          </p>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-full bg-accent py-3.5 text-center text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02]"
          >
            Hubungi via Instagram ↗
          </a>
        </div>
      )}
    </form>
  );
}
