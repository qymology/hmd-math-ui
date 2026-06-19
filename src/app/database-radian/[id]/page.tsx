import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { supabase, type SoalRow } from "@/lib/supabase";

export default async function SoalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data } = await supabase
    .from("soal")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  const soal = data as SoalRow | null;
  if (!soal) notFound();

  const fileUrl = supabase.storage
    .from("soal-files")
    .getPublicUrl(soal.file_path).data.publicUrl;
  const isPng = soal.file_type === "png";

  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <Link
            href="/database-radian"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            ← Kembali ke Database Radian
          </Link>

          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_300px]">
            <div>
              <div className="flex flex-wrap gap-2">
                {soal.jenis && <Badge>{soal.jenis}</Badge>}
                <Badge>
                  {soal.semester}
                  {soal.tahun ? ` ${soal.tahun}` : ""}
                </Badge>
                {soal.ada_kunci && <Badge accent>+ Kunci Jawaban</Badge>}
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold">
                {soal.mata_kuliah}
              </h1>
              <p className="mt-2 text-muted">
                {[soal.kode_mk, soal.dosen].filter(Boolean).join(" · ")}
              </p>

              {/* Pratinjau file */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface">
                {isPng ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={fileUrl}
                    alt={`Soal ${soal.mata_kuliah}`}
                    className="h-auto w-full"
                  />
                ) : (
                  <iframe
                    src={fileUrl}
                    title={`Soal ${soal.mata_kuliah}`}
                    className="aspect-[3/4] w-full"
                  />
                )}
              </div>
            </div>

            <aside className="md:sticky md:top-24 md:h-fit">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="font-display text-sm font-semibold">Detail</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <Row k="Mata Kuliah" v={soal.mata_kuliah} />
                  {soal.kode_mk && <Row k="Kode" v={soal.kode_mk} />}
                  {soal.jenis && <Row k="Jenis" v={soal.jenis} />}
                  {soal.tahun && <Row k="Tahun" v={String(soal.tahun)} />}
                  {soal.semester && <Row k="Semester" v={soal.semester} />}
                  {soal.dosen && <Row k="Dosen" v={soal.dosen} />}
                  <Row k="Kunci" v={soal.ada_kunci ? "Tersedia" : "Tidak ada"} />
                </dl>

                {soal.topik.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {soal.topik.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-bg/60 px-2 py-0.5 text-[11px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full rounded-full bg-accent py-3 text-center text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02]"
                >
                  Unduh {soal.file_type?.toUpperCase() ?? "Berkas"}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function Badge({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        accent ? "bg-accent/15 text-accent" : "border border-border text-muted"
      }`}
    >
      {children}
    </span>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border pb-2 last:border-0">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}
