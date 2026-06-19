import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PersonAvatar } from "@/components/person-avatar";
import { pengurusInti } from "@/lib/data";

export function generateStaticParams() {
  return pengurusInti.filter((p) => p.profil).map((p) => ({ slug: p.slug }));
}

export default async function PengurusDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const orang = pengurusInti.find((p) => p.slug === slug);
  if (!orang || !orang.profil) notFound();

  const { profil } = orang;

  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-4xl px-6 py-14">
            <Link
              href="/struktur"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              ← Kembali ke Struktur
            </Link>

            <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-accent/50 bg-surface-2">
                <PersonAvatar
                  foto={profil.foto}
                  nama={orang.nama}
                  iconClassName="h-14 w-14 text-muted"
                />
              </div>
              <div>
                <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                  {orang.posisi.toUpperCase()}
                </span>
                <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                  {orang.nama ?? "Nama menyusul"}
                </h1>
                {profil.headline && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {profil.headline}
                  </p>
                )}
                {profil.linkedin && (
                  <a
                    href={profil.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-fg transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-14">
          {/* Pengalaman */}
          {profil.pengalaman && profil.pengalaman.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-bold">Pengalaman</h2>
              <div className="mt-7 space-y-9">
                {profil.pengalaman.map((exp) => (
                  <div key={exp.organisasi} className="flex gap-4">
                    <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold">
                        {exp.organisasi}
                      </h3>
                      <ul className="mt-3 space-y-3 border-l border-border pl-5">
                        {exp.peran.map((r) => (
                          <li key={r.posisi}>
                            <div className="font-medium text-fg">{r.posisi}</div>
                            <div className="text-sm text-muted">{r.periode}</div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pendidikan */}
          {profil.pendidikan && profil.pendidikan.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold">Pendidikan</h2>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                {profil.pendidikan.map((edu) => (
                  <div
                    key={edu.institusi}
                    className="rounded-2xl border border-border bg-surface-2 p-5"
                  >
                    <h3 className="font-display text-lg font-semibold">
                      {edu.institusi}
                    </h3>
                    {edu.jurusan && (
                      <p className="mt-1 text-sm text-fg/90">{edu.jurusan}</p>
                    )}
                    <p className="mt-1 text-sm text-muted">{edu.periode}</p>
                    {edu.catatan && edu.catatan.length > 0 && (
                      <ul className="mt-3 space-y-1.5 text-sm text-muted">
                        {edu.catatan.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-0.5 text-accent">·</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
