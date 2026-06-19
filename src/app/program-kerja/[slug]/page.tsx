import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DivisiIcon } from "@/components/divisi-icon";
import { prokerUnggulan, divisi, type ProkerStatus } from "@/lib/data";
import { getProkerWithKonten } from "@/lib/konten";

// Konten bisa di-edit lewat /admin (tersimpan di Supabase) → render selalu segar.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return prokerUnggulan.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = prokerUnggulan.find((x) => x.id === slug);
  return {
    title: p
      ? `${p.judul} — Program Kerja HMDM FMIPA UI 2026`
      : "Program Kerja — HMDM FMIPA UI 2026",
  };
}

const statusStyle: Record<ProkerStatus, string> = {
  "Akan Datang": "border border-border text-muted",
  "Pendaftaran Dibuka": "bg-accent text-[#2a0d0d]",
  Berjalan: "bg-accent/15 text-accent",
  Selesai: "bg-maroon/30 text-accent-soft",
};

// Cari divisi yang cocok dengan label penyelenggara proker (untuk tautan ke /struktur).
function cariDivisi(label: string) {
  const lower = label.toLowerCase();
  return divisi.find((d) => lower.includes(d.nama.toLowerCase()));
}

export default async function ProkerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getProkerWithKonten(slug);
  if (!p) notFound();

  const unit = cariDivisi(p.divisi);
  const iconSlug = unit?.slug ?? p.divisi.split(" ").pop()!.toLowerCase();

  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-4xl px-6 py-14">
            <Link
              href="/program-kerja"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              ← Kembali ke Program Kerja
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {p.inovasi && (
                <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-wide text-[#2a0d0d]">
                  Inovasi
                </span>
              )}
              {p.status && (
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${statusStyle[p.status]}`}
                >
                  {p.status}
                </span>
              )}
              <span className="text-[11px] text-muted">{p.periode}</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold italic md:text-5xl">
              {p.judul}
            </h1>
            {p.akronim && (
              <p className="mt-2 text-accent-soft">{p.akronim}</p>
            )}

            {/* Penyelenggara */}
            <div className="mt-5">
              {unit ? (
                <Link
                  href={`/struktur/${unit.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent/10"
                >
                  <DivisiIcon slug={iconSlug} className="h-4 w-4" />
                  {p.divisi}
                </Link>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted">
                  <DivisiIcon slug={iconSlug} className="h-4 w-4" />
                  {p.divisi}
                </span>
              )}
            </div>

            {/* Tautan utama (pendaftaran dll) */}
            {p.tautan && p.tautan.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {p.tautan.map((t) => (
                  <a
                    key={t.url}
                    href={t.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.03] ${
                      t.utama
                        ? "bg-accent text-[#2a0d0d]"
                        : "border border-border text-fg hover:border-accent/60"
                    }`}
                  >
                    {t.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-14">
          {/* Tentang proker */}
          <section>
            <h2 className="font-display text-2xl font-bold">Tentang Program</h2>
            <p className="mt-5 leading-relaxed text-fg/90">
              {p.deskripsiLengkap ?? p.ringkas}
            </p>
          </section>

          {/* Tujuan */}
          {p.tujuan && p.tujuan.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold">Tujuan</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.tujuan.map((t, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-surface-2 p-5"
                  >
                    <span className="mt-0.5 text-accent">✦</span>
                    <span className="text-sm leading-relaxed text-fg/90">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Galeri / dokumentasi */}
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold">Dokumentasi</h2>
            {p.galeri && p.galeri.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {p.galeri.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={src}
                    alt={`Dokumentasi ${p.judul} ${i + 1}`}
                    className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
                  />
                ))}
              </div>
            ) : (
              <div className="mt-6 grid place-items-center rounded-2xl border border-dashed border-border bg-surface-2 px-6 py-16 text-center">
                <p className="max-w-md text-sm text-muted">
                  {p.status === "Selesai"
                    ? `Dokumentasi ${p.judul} akan tampil di sini.`
                    : `Foto & dokumentasi akan tampil di sini setelah ${p.judul} berjalan.`}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
