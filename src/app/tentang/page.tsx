import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { BrandMark } from "@/components/brand-mark";
import { divisi, programStudi, tentang, nilai, filosofiLogo } from "@/lib/data";

export const metadata = {
  title: "Tentang — HMDM FMIPA UI 2026",
};

const jumlahDepartemen = divisi.filter((d) => d.tipe === "Departemen").length;
const jumlahBiro = divisi.filter((d) => d.tipe === "Biro").length;

export default function TentangPage() {
  const adaVisi = tentang.visi.trim().length > 0;
  const adaMisi = tentang.misi.length > 0;

  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-7xl px-6 py-16">
            <span className="text-sm font-semibold tracking-[0.18em] text-accent">
              TENTANG KAMI
            </span>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
              Satu rumah bagi mahasiswa Matematika UI.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Himpunan Mahasiswa Departemen Matematika FMIPA Universitas
              Indonesia (HMDM FMIPA UI) adalah wadah kemahasiswaan bagi seluruh
              mahasiswa Departemen Matematika UI —{" "}
              <span className="font-display italic text-accent-soft">
                Bersatu Dobrak Limitasi.
              </span>
            </p>
          </div>
        </section>

        {/* Narasi */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
            <h2 className="font-display text-3xl font-bold leading-snug">
              Mendobrak limitasi, bersama.
            </h2>
            <div className="space-y-5 leading-relaxed text-muted">
              <p>
                Mengusung semangat{" "}
                <span className="text-fg">Pendobrak Limitasi</span>, kepengurusan
                2026 menggerakkan himpunan melalui {jumlahDepartemen} departemen
                dan {jumlahBiro} biro yang saling melengkapi — dari penalaran
                keilmuan, pengembangan karier, seni, olahraga, hingga media dan
                pengabdian masyarakat.
              </p>
              <p>
                HMDM hadir untuk menjadi ruang tumbuh: tempat mahasiswa
                Matematika, Statistika, Ilmu Aktuaria, dan Magister Matematika
                berkolaborasi, berkarya, dan saling mendukung sepanjang masa
                studinya.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-border bg-surface">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-4">
            {[
              { k: String(jumlahDepartemen), v: "Departemen" },
              { k: String(jumlahBiro), v: "Biro" },
              { k: String(programStudi.length), v: "Program Studi" },
              { k: "2026", v: "Kepengurusan" },
            ].map((s) => (
              <div key={s.v} className="px-6 py-10 text-center">
                <div className="font-display text-3xl font-bold text-accent md:text-4xl">
                  {s.k}
                </div>
                <div className="mt-2 text-sm text-muted">{s.v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Visi */}
            <div className="rounded-2xl border border-border bg-surface-2 p-8">
              <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                VISI
              </span>
              {adaVisi ? (
                <p className="mt-5 font-display text-2xl font-bold leading-snug">
                  {tentang.visi}
                </p>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-border bg-bg/30 p-5 text-sm italic text-muted">
                  Visi resmi HMDM FMIPA UI 2026 akan ditampilkan di sini.
                </p>
              )}
            </div>

            {/* Misi */}
            <div className="rounded-2xl border border-border bg-surface-2 p-8">
              <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                MISI
              </span>
              {adaMisi ? (
                <ol className="mt-5 space-y-4">
                  {tentang.misi.map((m, i) => (
                    <li key={m} className="flex gap-3">
                      <span className="font-display text-lg font-bold text-accent">
                        {i + 1}.
                      </span>
                      <span className="text-fg/90">{m}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-border bg-bg/30 p-5 text-sm italic text-muted">
                  Poin-poin misi HMDM FMIPA UI 2026 akan ditampilkan di sini.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Nilai */}
        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                NILAI KAMI
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold">
                Kolektif · Katalis · Kompeten
              </h2>
              <p className="mt-3 text-muted">
                Tiga nilai yang menjadi fondasi setiap gerak HMDM FMIPA UI 2026.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {nilai.map((n, i) => (
                <div
                  key={n.nama}
                  className="rounded-2xl border border-border bg-surface-2 p-7"
                >
                  <div className="font-display text-5xl font-bold text-accent/30">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold italic">
                    {n.nama}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {n.deskripsi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filosofi Logo */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                FILOSOFI LOGO
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold">
                Makna di balik lambang.
              </h2>
              <p className="mt-3 text-muted">
                Setiap elemen logo HMDM 2026 membawa makna yang merefleksikan
                nilai Kolektif, Katalis, dan Kompeten.
              </p>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filosofiLogo.map((f) => (
                <div
                  key={f.elemen}
                  className="rounded-2xl border border-border bg-surface-2 p-6"
                >
                  <h3 className="font-display text-lg font-bold text-accent-soft">
                    {f.elemen}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {f.makna}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Program Studi */}
        <section className="border-t border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <h2 className="font-display text-3xl font-bold">
              Program studi yang dinaungi
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Departemen Matematika FMIPA UI menaungi empat program studi.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {programStudi.map((p) => (
                <div
                  key={`${p.nama}-${p.jenjang}`}
                  className="rounded-2xl border border-border bg-surface-2 p-6"
                >
                  <div className="text-xs font-semibold tracking-wide text-accent">
                    {p.jenjang}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold italic">
                    {p.nama}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden border-t border-border">
          <div className="cosmic-bg" />
          <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
            <BrandMark className="mx-auto h-14 w-14" />
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-bold leading-tight md:text-4xl">
              Kenali orang-orang di baliknya.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Pengurus inti, departemen, dan biro yang menggerakkan HMDM
              sepanjang 2026.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/struktur"
                className="rounded-full bg-accent px-7 py-3.5 font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03]"
              >
                Lihat Struktur
              </Link>
              <Link
                href="/database-radian"
                className="rounded-full border border-border px-7 py-3.5 font-semibold text-fg transition-colors hover:bg-surface"
              >
                Database Radian
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
