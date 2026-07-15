import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { BrandMark } from "@/components/brand-mark";
import { DivisiIcon } from "@/components/divisi-icon";
import { PengurusChart } from "@/components/pengurus-chart";
import { ProkerMarquee } from "@/components/proker-marquee";
import { FormulaField } from "@/components/formula-field";
import { getAllDivisiWithKonten } from "@/lib/konten";

// Foto BPH per divisi bisa diubah lewat /admin → render selalu segar.
export const dynamic = "force-dynamic";

const stars = [
  { top: "14%", left: "20%", size: 2, delay: "0s" },
  { top: "24%", left: "76%", size: 3, delay: "1.2s" },
  { top: "34%", left: "44%", size: 2, delay: "0.6s" },
  { top: "48%", left: "86%", size: 2, delay: "2s" },
  { top: "62%", left: "14%", size: 3, delay: "1.6s" },
  { top: "20%", left: "57%", size: 2, delay: "2.4s" },
];

export default async function Home() {
  const divisi = await getAllDivisiWithKonten();
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        {/* HERO */}
        <section className="relative flex min-h-screen items-center overflow-hidden">
          <div className="cosmic-bg" />
          <div className="grid-overlay" />
          <FormulaField />
          {stars.map((s, i) => (
            <span
              key={i}
              className="star"
              style={{
                top: s.top,
                left: s.left,
                width: s.size,
                height: s.size,
                animationDelay: s.delay,
              }}
            />
          ))}

          <div className="relative mx-auto w-full max-w-7xl px-6 pt-24">
            <div className="max-w-3xl">
              <span className="rise inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-surface/50 px-4 py-1.5 text-xs tracking-[0.18em] text-muted backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                HMDM FMIPA UI · KEPENGURUSAN 2026
              </span>

              <h1
                className="rise mt-8 font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-[5.25rem]"
                style={{ animationDelay: "0.08s" }}
              >
                Mendobrak Bersama
                <br />
                <span className="stat-number italic">HMDM 2026.</span>
              </h1>

              <p
                className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted"
                style={{ animationDelay: "0.16s" }}
              >
                Himpunan Mahasiswa Departemen Matematika FMIPA Universitas
                Indonesia. Satu rumah bagi Matematika, Statistika, Ilmu Aktuaria,
                dan Magister Matematika —{" "}
                <span className="font-display italic text-accent-soft">
                  Bersatu Dobrak Limitasi.
                </span>
              </p>

              <div
                className="rise mt-11 flex flex-wrap items-center gap-4"
                style={{ animationDelay: "0.24s" }}
              >
                <Link href="/struktur" className="btn-gold px-7 py-3.5">
                  Kenali Pengurus
                </Link>
                <Link
                  href="/database-radian"
                  className="btn-ghost px-7 py-3.5 text-fg"
                >
                  Database Radian
                </Link>
              </div>
            </div>
          </div>

          {/* scroll hint */}
          <div
            className="rise absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
            style={{ animationDelay: "0.6s" }}
            aria-hidden="true"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted/70">
              Scroll
            </span>
            <span className="scroll-hint block h-8 w-px bg-gradient-to-b from-accent/60 to-transparent" />
          </div>

          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
        </section>

        {/* STATS */}
        <section className="relative border-y border-border bg-surface">
          <div className="hairline-gold absolute inset-x-0 top-0" />
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-4">
            {[
              { k: "7", v: "Departemen" },
              { k: "6", v: "Biro" },
              { k: "4", v: "Program Studi" },
              { k: "2026", v: "Kepengurusan" },
            ].map((s, i) => (
              <div
                key={s.v}
                data-reveal
                style={{ "--reveal-delay": `${i * 0.07}s` } as React.CSSProperties}
                className="px-6 py-12 text-center"
              >
                <div className="stat-number font-display text-4xl font-bold md:text-5xl">
                  {s.k}
                </div>
                <div className="mt-2.5 text-sm tracking-wide text-muted">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROGRAM KERJA — marquee */}
        <section className="border-b border-border py-24">
          <div className="mx-auto mb-12 max-w-7xl px-6" data-reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                  YANG SEDANG BERGERAK
                </span>
                <h2 className="mt-4 font-display text-4xl font-bold md:text-[2.75rem]">
                  Program Kerja.
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">
                  Inisiatif dan kegiatan unggulan dari tiap departemen dan biro
                  sepanjang kepengurusan.
                </p>
              </div>
              <Link
                href="/program-kerja"
                className="group text-sm text-muted transition-colors hover:text-fg"
              >
                Lihat semua program{" "}
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
          <ProkerMarquee />
        </section>

        {/* STRUKTUR */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end" data-reveal>
            <div>
              <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                PENDOBRAK LIMITASI
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold md:text-[2.75rem]">
                Departemen & Biro.
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                Tiga belas unit yang menggerakkan himpunan, dari penalaran
                keilmuan hingga media dan pengabdian masyarakat.
              </p>
            </div>
            <Link
              href="/struktur"
              className="group text-sm text-muted transition-colors hover:text-fg"
            >
              Lihat struktur lengkap{" "}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {divisi.map((d, i) => (
              <Link
                key={d.slug}
                href={`/struktur/${d.slug}`}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 0.08}s` } as React.CSSProperties}
                className="card-lift group relative overflow-hidden rounded-2xl border border-border bg-surface-2 p-6"
              >
                {/* Foto BPH & Deputi: portrait ~2/5 di kanan, 'pop up' saat hover */}
                {d.fotoBph && (
                  <div
                    className="absolute inset-y-0 right-0 w-2/5"
                    aria-hidden="true"
                  >
                    {/* tile foto: idle nempel rata, hover menjorok + rounded + shadow */}
                    <div className="absolute inset-0 overflow-hidden transition-all duration-500 ease-out group-hover:inset-2.5 group-hover:rounded-2xl group-hover:shadow-2xl group-hover:shadow-black/60 group-hover:ring-1 group-hover:ring-accent/20 motion-reduce:transition-none">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={d.fotoBph}
                        alt=""
                        className="h-full w-full object-cover object-top saturate-[.6] transition-[filter] duration-500 group-hover:saturate-100"
                      />
                      {/* tint maroon, memudar saat hover (warna asli keluar) */}
                      <div className="absolute inset-0 bg-maroon/45 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-25" />
                    </div>
                    {/* fade tepi kiri (idle) — hilang saat hover supaya foto tampak terpisah */}
                    <div className="absolute inset-0 bg-gradient-to-r from-surface-2 via-surface-2/55 to-transparent transition-opacity duration-500 group-hover:opacity-0" />
                  </div>
                )}
                <div className="relative flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                      d.tipe === "Departemen"
                        ? "bg-maroon/30 text-accent-soft"
                        : "border border-accent/40 text-accent"
                    }`}
                  >
                    {d.tipe}
                  </span>
                  <span className="font-display text-sm text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                    →
                  </span>
                </div>
                <div className="relative mt-6 grid h-12 w-12 place-items-center rounded-xl border border-border bg-bg/40 text-accent transition-all duration-200 group-hover:-rotate-3 group-hover:scale-105 group-hover:border-accent/50 motion-reduce:transition-none">
                  <DivisiIcon slug={d.slug} className="h-6 w-6" />
                </div>
                <h3 className="relative mt-4 font-display text-2xl font-bold italic">
                  {d.nama}
                </h3>
                <p className="relative mt-2 max-w-[60%] text-sm leading-relaxed text-muted">
                  {d.deskripsi}
                </p>
              </Link>
            ))}
          </div>

          {/* Pengurus inti — bagan */}
          <div
            className="relative mt-14 overflow-hidden rounded-2xl border border-border bg-surface px-6 py-12"
            data-reveal
          >
            <div className="cosmic-bg opacity-40" />
            <div className="hairline-gold absolute inset-x-8 top-0" />
            <h3 className="relative text-center font-display text-sm font-semibold tracking-[0.18em] text-accent-soft">
              PENGURUS INTI
            </h3>
            <div className="relative mt-10">
              <PengurusChart />
            </div>
          </div>
        </section>

        {/* DATABASE RADIAN — fitur */}
        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div data-reveal>
                <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                  FITUR · DATABASE RADIAN
                </span>
                <h2 className="mt-4 font-display text-4xl font-bold leading-tight">
                  Arsip soal yang akhirnya rapi.
                </h2>
                <p className="mt-5 leading-relaxed text-muted">
                  Database Radian membawa seluruh arsip soal ujian ke satu tempat
                  yang terstruktur dan bisa dicari — tak perlu lagi menelusuri
                  folder Drive bertingkat. Persembahan Departemen Radian.
                </p>
                <ul className="mt-7 space-y-3">
                  {[
                    "Filter: mata kuliah, tahun, semester, jenis, dosen",
                    "Tandai mana yang sudah ada kunci jawaban",
                    "Pratinjau berkas langsung tanpa unduh",
                    "Khusus mahasiswa Matematika UI",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 text-accent">✦</span>
                      <span className="text-fg/90">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/database-radian"
                  className="btn-gold mt-9 inline-flex px-6 py-3"
                >
                  Buka Database Radian →
                </Link>
              </div>

              {/* Mock preview card */}
              <div className="relative" data-reveal style={{ "--reveal-delay": "0.12s" } as React.CSSProperties}>
                <div className="cosmic-bg opacity-60" />
                {/* glow ambient di belakang kartu */}
                <div
                  className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(227,182,87,0.12),transparent_70%)]"
                  aria-hidden="true"
                />
                <div className="float-soft glass relative rounded-2xl p-5 shadow-2xl">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="ml-3 text-xs text-muted">database-radian</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { mk: "Kalkulus 1", t: "UTS · 2024", k: true },
                      { mk: "Aljabar Linear", t: "UAS · 2023", k: false },
                      { mk: "Struktur Aljabar", t: "UAS · 2024", k: true },
                    ].map((r) => (
                      <div
                        key={r.mk}
                        className="flex items-center justify-between rounded-xl border border-border bg-bg/40 px-4 py-3"
                      >
                        <div>
                          <div className="font-display text-sm font-semibold">
                            {r.mk}
                          </div>
                          <div className="text-xs text-muted">{r.t}</div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            r.k
                              ? "bg-accent/15 text-accent"
                              : "bg-border/60 text-muted"
                          }`}
                        >
                          {r.k ? "+ Kunci" : "Tanpa Kunci"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden">
          <div className="cosmic-bg" />
          <div className="grid-overlay opacity-60" />
          <div className="relative mx-auto max-w-7xl px-6 py-32 text-center" data-reveal>
            <BrandMark className="mx-auto h-16 w-16" />
            <h2 className="mx-auto mt-7 max-w-2xl font-display text-4xl font-bold leading-tight text-balance md:text-5xl">
              Punya arsip soal? Bagikan untuk angkatan berikutnya.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
              Setiap kontribusi membuat Database Radian makin lengkap. Unggah
              soalmu, tim kami yang merapikan.
            </p>
            <Link href="/kontribusi" className="btn-gold mt-10 inline-flex px-8 py-4">
              Kontribusi Soal
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
