import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DivisiIcon } from "@/components/divisi-icon";
import { prokerUnggulan } from "@/lib/data";

export const metadata = {
  title: "Program Kerja — HMDM FMIPA UI 2026",
};

const unggulan = prokerUnggulan.filter((p) => !p.inovasi);
const inovasi = prokerUnggulan.filter((p) => p.inovasi);

export default function ProgramKerjaPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-7xl px-6 py-16">
            <span className="text-sm font-semibold tracking-[0.18em] text-accent">
              YANG SEDANG BERGERAK
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Program Kerja
            </h1>
            <p className="mt-4 max-w-2xl text-muted">
              Program unggulan dan inovasi HMDM FMIPA UI 2026 — wujud semangat{" "}
              <span className="font-display italic text-accent-soft">
                Bersatu Dobrak Limitasi.
              </span>
            </p>
          </div>
        </section>

        {/* Unggulan */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="font-display text-3xl font-bold">Program Unggulan</h2>
          <p className="mt-3 max-w-xl text-muted">
            Lima program besar yang menjadi tulang punggung kepengurusan 2026.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {unggulan.map((p) => (
              <Link
                key={p.id}
                href={`/program-kerja/${p.id}`}
                className="group flex flex-col rounded-2xl border border-border bg-surface-2 p-7 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-[11px] font-semibold tracking-wide text-accent">
                    <DivisiIcon
                      slug={p.divisi.split(" ").pop()!.toLowerCase()}
                      className="h-3.5 w-3.5"
                    />
                    {p.divisi}
                  </span>
                  <span className="flex items-center gap-2 text-[11px] text-muted">
                    {p.status && (
                      <span className="rounded-full bg-surface px-2 py-0.5 font-semibold text-accent-soft">
                        {p.status}
                      </span>
                    )}
                    {p.periode}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold italic">
                  {p.judul}
                </h3>
                {p.akronim && (
                  <p className="mt-1 text-sm text-accent-soft">{p.akronim}</p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {p.ringkas}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Lihat detail
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Inovasi */}
        {inovasi.length > 0 && (
          <section className="border-t border-border bg-surface">
            <div className="mx-auto max-w-7xl px-6 py-20">
              <h2 className="font-display text-3xl font-bold">
                Program Inovasi
              </h2>
              <p className="mt-3 max-w-xl text-muted">
                Gagasan baru untuk menjawab kebutuhan warga Departemen
                Matematika.
              </p>
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {inovasi.map((p) => (
                  <Link
                    key={p.id}
                    href={`/program-kerja/${p.id}`}
                    className="group flex flex-col rounded-2xl border border-accent/30 bg-accent/5 p-7 transition-colors hover:border-accent/60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-wide text-[#2a0d0d]">
                        Inovasi
                      </span>
                      <span className="text-[11px] text-muted">{p.divisi}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold italic">
                      {p.judul}
                    </h3>
                    {p.akronim && (
                      <p className="mt-1 text-sm text-accent-soft">
                        {p.akronim}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {p.ringkas}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                      Lihat detail
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-16 text-center">
            <h2 className="mx-auto max-w-xl font-display text-2xl font-bold">
              Penasaran siapa yang menggerakkan tiap program?
            </h2>
            <Link
              href="/struktur"
              className="mt-7 inline-flex rounded-full bg-accent px-7 py-3.5 font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03]"
            >
              Lihat Struktur Organisasi
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
