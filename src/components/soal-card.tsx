import Link from "next/link";

export type SoalView = {
  id: string;
  mataKuliah: string;
  kodeMK: string;
  tahun: number;
  semester: string;
  jenis: string;
  dosen: string;
  adaKunci: boolean;
  topik: string[];
};

const jenisColor: Record<string, string> = {
  UTS: "bg-blue-500/15 text-blue-300",
  UAS: "bg-purple-500/15 text-purple-300",
  Kuis: "bg-emerald-500/15 text-emerald-300",
  Latihan: "bg-zinc-500/15 text-zinc-300",
};

export function SoalCard({ soal }: { soal: SoalView }) {
  return (
    <Link
      href={`/database-radian/${soal.id}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface-2 p-5 transition-colors hover:border-accent/50"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            jenisColor[soal.jenis] ?? "bg-border text-muted"
          }`}
        >
          {soal.jenis}
        </span>
        {soal.adaKunci && (
          <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-semibold text-accent">
            + Kunci
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-lg font-bold leading-snug">
        {soal.mataKuliah}
      </h3>
      {soal.kodeMK && <p className="mt-1 text-xs text-muted">{soal.kodeMK}</p>}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {soal.topik.map((t) => (
          <span
            key={t}
            className="rounded-md bg-bg/60 px-2 py-0.5 text-[11px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
        <span>
          {soal.semester}
          {soal.tahun ? ` ${soal.tahun}` : ""}
        </span>
        <span className="truncate pl-2">{soal.dosen}</span>
      </div>
    </Link>
  );
}
