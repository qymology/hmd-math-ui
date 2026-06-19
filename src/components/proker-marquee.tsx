import Link from "next/link";
import { prokerUnggulan } from "@/lib/data";
import { DivisiIcon } from "@/components/divisi-icon";

function Card({
  id,
  judul,
  divisi,
  periode,
  ringkas,
}: {
  id: string;
  judul: string;
  divisi: string;
  periode: string;
  ringkas: string;
}) {
  return (
    <Link
      href={`/program-kerja/${id}`}
      className="mx-3 flex w-80 shrink-0 flex-col rounded-2xl border border-border bg-surface-2 p-6 transition-colors hover:border-accent/50"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-[11px] font-semibold tracking-wide text-accent">
          <DivisiIcon
            slug={divisi.split(" ").pop()!.toLowerCase()}
            className="h-3.5 w-3.5"
          />
          {divisi}
        </span>
        <span className="text-[11px] text-muted">{periode}</span>
      </div>
      <h3 className="mt-5 font-display text-xl font-bold italic">{judul}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{ringkas}</p>
    </Link>
  );
}

export function ProkerMarquee() {
  // gandakan list agar loop mulus
  const items = [...prokerUnggulan, ...prokerUnggulan];

  return (
    <div className="marquee py-2">
      <div className="marquee-track">
        {items.map((p, i) => (
          <Card
            key={`${p.id}-${i}`}
            id={p.id}
            judul={p.judul}
            divisi={p.divisi}
            periode={p.periode}
            ringkas={p.ringkas}
          />
        ))}
      </div>
    </div>
  );
}
