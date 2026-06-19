import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { DivisiIcon } from "@/components/divisi-icon";
import { divisi, type KontakPerson } from "@/lib/data";
import { getDivisiWithKonten } from "@/lib/konten";

// Konten bisa di-edit lewat /admin (tersimpan di Supabase) → render selalu segar.
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return divisi.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = divisi.find((x) => x.slug === slug);
  return {
    title: d
      ? `${d.nama} — ${d.tipe} HMDM FMIPA UI 2026`
      : "Struktur — HMDM FMIPA UI 2026",
  };
}

function PersonAvatar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0z" />
    </svg>
  );
}

function waUrl(no: string): string {
  const t = no.trim();
  if (t.startsWith("http")) return t;
  const digit = t.replace(/[^0-9]/g, "").replace(/^0/, "62");
  return `https://wa.me/${digit}`;
}

function ContactLinks({ k }: { k?: KontakPerson }) {
  if (!k) return null;
  const items: { href: string; label: string }[] = [];
  if (k.linkedin) items.push({ href: k.linkedin, label: "LinkedIn" });
  if (k.whatsapp) items.push({ href: waUrl(k.whatsapp), label: "WhatsApp" });
  if (k.email) items.push({ href: `mailto:${k.email}`, label: "Email" });
  if (items.length === 0 && !(k.pengalaman && k.pengalaman.length)) return null;
  return (
    <div className="mt-2 space-y-2">
      {items.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-accent/30 px-2.5 py-0.5 text-[11px] font-medium text-accent transition-colors hover:bg-accent/10"
            >
              {it.label}
            </a>
          ))}
        </div>
      )}
      {k.pengalaman && k.pengalaman.length > 0 && (
        <ul className="space-y-0.5">
          {k.pengalaman.map((p, i) => (
            <li key={i} className="text-[11px] leading-snug text-muted">
              • {p}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function DivisiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = await getDivisiWithKonten(slug);
  if (!d) notFound();

  const jumlahPengurus =
    (d.kepala ? 1 : 0) + (d.deputi?.length ?? 0) + (d.staf?.length ?? 0);

  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          {/* Foto pemanis sebagai background */}
          {d.galeri && d.galeri.length > 0 && (
            <div className="absolute inset-0" aria-hidden="true">
              {d.galeri.length === 1 ? (
                // 1 foto → statis, isi penuh
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={d.galeri[0]}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                // ≥2 foto → bergerak horizontal
                <div className="marquee h-full">
                  <div
                    className="marquee-track h-full"
                    style={{ animationDuration: "60s" }}
                  >
                    {[...d.galeri, ...d.galeri].map((src, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={i}
                        src={src}
                        alt=""
                        className="h-full w-auto object-cover"
                      />
                    ))}
                  </div>
                </div>
              )}
              {/* overlay agar teks tetap terbaca */}
              <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/30" />
            </div>
          )}
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-4xl px-6 py-14">
            <Link
              href="/struktur"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              ← Kembali ke Struktur
            </Link>

            <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-border bg-bg/40 text-accent">
                <DivisiIcon slug={d.slug} className="h-10 w-10" />
              </div>
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                    d.tipe === "Departemen"
                      ? "bg-maroon/30 text-accent-soft"
                      : "border border-accent/40 text-accent"
                  }`}
                >
                  {d.tipe}
                </span>
                <h1 className="mt-3 font-display text-4xl font-bold italic md:text-5xl">
                  {d.nama}
                </h1>
                <p className="mt-3 max-w-2xl text-muted">{d.deskripsi}</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-14">
          {/* Tentang divisi */}
          {d.deskripsiPanjang && (
            <section>
              <h2 className="font-display text-2xl font-bold">
                Tentang {d.nama}
              </h2>
              <p className="mt-5 leading-relaxed text-fg/90">
                {d.deskripsiPanjang}
              </p>
            </section>
          )}

          {/* Tugas pokok */}
          {d.tugas && d.tugas.length > 0 && (
            <section className={d.deskripsiPanjang ? "mt-14" : ""}>
              <h2 className="font-display text-2xl font-bold">
                Tugas &amp; Fungsi
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {d.tugas.map((t, i) => (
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

          {/* Program kerja */}
          {d.proker && d.proker.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold">Program Kerja</h2>
              <div className="mt-6 space-y-5">
                {d.proker.map((p) => (
                  <article
                    key={p.judul}
                    className="flex flex-col rounded-2xl border border-border bg-surface-2 p-6 transition-colors hover:border-accent/40"
                  >
                    <h3 className="font-display text-xl font-bold italic">
                      {p.judul}
                    </h3>
                    {p.akronim && (
                      <p className="mt-1 text-sm text-accent-soft">{p.akronim}</p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {p.ringkas}
                    </p>
                    {p.galeri && p.galeri.length > 0 && (
                      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {p.galeri.map((src, i) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={i}
                            src={src}
                            alt={`${p.judul} ${i + 1}`}
                            className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
                          />
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Pengurus */}
          <section className="mt-14">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-2xl font-bold">Pengurus</h2>
              {jumlahPengurus > 0 && (
                <span className="text-sm text-muted">
                  {jumlahPengurus} orang
                </span>
              )}
            </div>

            {/* Kepala + deputi */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-accent/30 bg-surface-2 p-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/30 bg-bg/40">
                  <PersonAvatar className="h-6 w-6 text-muted" />
                </div>
                <div className="min-w-0">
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
                  {d.kepala && <ContactLinks k={d.kontak?.[d.kepala]} />}
                </div>
              </div>

              {d.deputi?.map((dep) => (
                <div
                  key={dep.nama}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-surface-2 p-4"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-bg/40">
                    <PersonAvatar className="h-6 w-6 text-muted" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wide text-muted">
                      {dep.peran}
                    </div>
                    <div className="font-display text-sm font-semibold">
                      {dep.nama}
                    </div>
                    <ContactLinks k={d.kontak?.[dep.nama]} />
                  </div>
                </div>
              ))}
            </div>

            {/* Staf */}
            {d.staf && d.staf.length > 0 && (
              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wide text-muted">
                  Staf · {d.staf.length} orang
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {d.staf.map((s) => {
                    const k = d.kontak?.[s.nama];
                    return (
                      <div
                        key={s.nama}
                        className="rounded-lg border border-border bg-bg/30 px-3 py-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium">{s.nama}</span>
                          <span className="shrink-0 text-[10px] text-muted">
                            {s.prodi} {s.angkatan}
                          </span>
                        </div>
                        <ContactLinks k={k} />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
