import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DivisiIcon } from "@/components/divisi-icon";
import { PengurusChart } from "@/components/pengurus-chart";
import { divisi, type Divisi } from "@/lib/data";

export const metadata = {
  title: "Struktur — HMDM FMIPA UI 2026",
};

const departemen = divisi.filter((d) => d.tipe === "Departemen");
const biro = divisi.filter((d) => d.tipe === "Biro");

function PersonAvatar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0z" />
    </svg>
  );
}

function UnitCard({ d }: { d: Divisi }) {
  return (
    <article
      id={d.slug}
      className="scroll-mt-24 rounded-2xl border border-border bg-surface-2 p-6 transition-colors hover:border-accent/40 sm:p-8"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-border bg-bg/40 text-accent">
          <DivisiIcon slug={d.slug} className="h-8 w-8" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/struktur/${d.slug}`}
              className="font-display text-2xl font-bold italic transition-colors hover:text-accent"
            >
              {d.nama}
            </Link>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                d.tipe === "Departemen"
                  ? "bg-maroon/30 text-accent-soft"
                  : "border border-accent/40 text-accent"
              }`}
            >
              {d.tipe}
            </span>
          </div>
          <p className="mt-2 leading-relaxed text-muted">{d.deskripsi}</p>

          {/* Kepala + Deputi */}
          <div className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/30 bg-bg/40">
                <PersonAvatar className="h-6 w-6 text-muted" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wide text-muted">
                  Kepala {d.tipe}
                </div>
                <div className="font-display text-sm font-semibold">
                  {d.kepala ?? (
                    <span className="italic font-normal text-muted">
                      Nama menyusul
                    </span>
                  )}
                </div>
              </div>
            </div>

            {d.deputi?.map((dep) => (
              <div key={dep.nama} className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-bg/40">
                  <PersonAvatar className="h-6 w-6 text-muted" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-muted">
                    {dep.peran}
                  </div>
                  <div className="font-display text-sm font-semibold">
                    {dep.nama}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Staf */}
          {d.staf && d.staf.length > 0 && (
            <div className="mt-5 border-t border-border pt-5">
              <div className="text-[11px] uppercase tracking-wide text-muted">
                Staf · {d.staf.length} orang
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {d.staf.map((s) => (
                  <div
                    key={s.nama}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-bg/30 px-3 py-2"
                  >
                    <span className="text-sm font-medium">{s.nama}</span>
                    <span className="shrink-0 text-[10px] text-muted">
                      {s.prodi} {s.angkatan}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lihat detail */}
          <div className="mt-6 border-t border-border pt-5">
            <Link
              href={`/struktur/${d.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-accent"
            >
              Lihat detail {d.tipe.toLowerCase()}
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function StrukturPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-7xl px-6 py-16">
            <span className="text-sm font-semibold tracking-[0.18em] text-accent">
              KEPENGURUSAN 2026
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold italic md:text-5xl">
              Struktur Organisasi
            </h1>
            <p className="mt-4 max-w-2xl text-muted">
              Tujuh departemen dan enam biro yang menggerakkan HMDM FMIPA UI,
              dipimpin oleh pengurus inti. Satu barisan untuk{" "}
              <span className="font-display italic text-accent-soft">
                Bersatu Dobrak Limitasi.
              </span>
            </p>
          </div>
        </section>

        {/* Pengurus inti */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <span className="text-sm font-semibold tracking-[0.18em] text-accent">
              PIMPINAN
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Pengurus Inti
            </h2>
          </div>
          <div className="mt-12">
            <PengurusChart />
          </div>
        </section>

        {/* Departemen */}
        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <h2 className="font-display text-3xl font-bold">
              Departemen
              <span className="ml-3 align-middle text-base font-normal text-muted">
                {departemen.length} unit
              </span>
            </h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {departemen.map((d) => (
                <UnitCard key={d.slug} d={d} />
              ))}
            </div>
          </div>
        </section>

        {/* Biro */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <h2 className="font-display text-3xl font-bold">
              Biro
              <span className="ml-3 align-middle text-base font-normal text-muted">
                {biro.length} unit
              </span>
            </h2>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {biro.map((d) => (
                <UnitCard key={d.slug} d={d} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
