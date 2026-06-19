import Link from "next/link";
import { pengurusInti, type Jabatan } from "@/lib/data";
import { PersonAvatar } from "@/components/person-avatar";

function Node({ p, ketua = false }: { p: Jabatan; ketua?: boolean }) {
  const hasProfil = !!p.profil;

  const inner = (
    <>
      <div
        className={`grid place-items-center overflow-hidden rounded-full bg-surface-2 transition-shadow ${
          ketua
            ? "h-24 w-24 border-2 border-accent shadow-[0_0_0_4px_rgba(227,182,87,0.12)]"
            : "h-20 w-20 border-2 border-accent/40"
        } ${hasProfil ? "group-hover:border-accent" : ""}`}
      >
        <PersonAvatar
          foto={p.profil?.foto}
          nama={p.nama}
          iconClassName={ketua ? "h-12 w-12 text-accent" : "h-10 w-10 text-muted"}
        />
      </div>
      <div
        className={`mt-3 font-display font-semibold leading-snug ${
          ketua ? "text-base text-accent-soft" : "text-sm text-fg"
        }`}
      >
        {p.posisi}
      </div>
      <div className="mt-0.5 text-xs italic text-muted">
        {p.nama ?? "Nama menyusul"}
        {p.prodi && (
          <span className="mt-0.5 block text-[11px] not-italic text-muted/80">
            {p.prodi} {p.angkatan}
          </span>
        )}
        {hasProfil && (
          <span className="mt-1 block not-italic text-[11px] text-accent opacity-0 transition-opacity group-hover:opacity-100">
            Lihat profil →
          </span>
        )}
      </div>
    </>
  );

  const cls = "group flex w-36 flex-col items-center text-center";

  return hasProfil ? (
    <Link href={`/pengurus/${p.slug}`} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export function PengurusChart() {
  const [ketua, ...subs] = pengurusInti;

  return (
    <div className="flex flex-col items-center">
      <Node p={ketua} ketua />

      {/* konektor vertikal dari ketua ke garis horizontal */}
      <span className="h-10 w-px bg-border" />

      <div className="w-full border-t border-border pt-10">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
          {subs.map((p) => (
            <div key={p.slug} className="relative flex flex-col items-center">
              {/* stub dari garis horizontal ke node */}
              <span className="absolute -top-10 h-10 w-px bg-border" />
              <Node p={p} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
