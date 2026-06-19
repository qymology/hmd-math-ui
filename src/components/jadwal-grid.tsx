"use client";

import { useMemo } from "react";
import { HARI_LIST, type JadwalRow, type Hari } from "@/lib/supabase";

const HOUR_PX = 56;
const DEFAULT_MIN_HOUR = 7;
const DEFAULT_MAX_HOUR = 18;
const DEFAULT_DURASI_MIN = 90;

function toMin(t: string | null): number | null {
  if (!t) return null;
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return null;
  return h * 60 + (m || 0);
}

function fmt(t: string | null): string {
  return t ? t.slice(0, 5) : "";
}

export function JadwalGrid({
  rows,
  onHapus,
}: {
  rows: JadwalRow[];
  onHapus: (id: string) => void;
}) {
  const { minHour, maxHour, byHari, unplaced } = useMemo(() => {
    let lo = DEFAULT_MIN_HOUR * 60;
    let hi = DEFAULT_MAX_HOUR * 60;
    const g: Record<Hari, JadwalRow[]> = {
      Senin: [],
      Selasa: [],
      Rabu: [],
      Kamis: [],
      Jumat: [],
      Sabtu: [],
    };
    const un: JadwalRow[] = [];
    for (const r of rows) {
      const start = toMin(r.jam_mulai);
      if (!r.hari || start === null) {
        un.push(r);
        continue;
      }
      g[r.hari as Hari].push(r);
      const end = toMin(r.jam_selesai) ?? start + DEFAULT_DURASI_MIN;
      lo = Math.min(lo, start);
      hi = Math.max(hi, end);
    }
    return {
      minHour: Math.floor(lo / 60),
      maxHour: Math.ceil(hi / 60),
      byHari: g,
      unplaced: un,
    };
  }, [rows]);

  const minMin = minHour * 60;
  const totalHeight = (maxHour - minHour) * HOUR_PX;
  const hours = Array.from({ length: maxHour - minHour + 1 }, (_, i) => minHour + i);
  const cols = `48px repeat(6, minmax(0, 1fr))`;

  return (
    <div>
      <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          {/* header hari */}
          <div className="grid" style={{ gridTemplateColumns: cols }}>
            <div />
            {HARI_LIST.map((d) => (
              <div
                key={d}
                className="pb-2 text-center text-xs font-semibold text-muted"
              >
                {d}
              </div>
            ))}
          </div>

          {/* body */}
          <div className="grid" style={{ gridTemplateColumns: cols }}>
            {/* gutter jam */}
            <div className="relative" style={{ height: totalHeight }}>
              {hours.map((h) => (
                <div
                  key={h}
                  className="absolute right-1.5 -translate-y-1/2 text-[10px] tabular-nums text-muted"
                  style={{ top: (h - minHour) * HOUR_PX }}
                >
                  {String(h).padStart(2, "0")}.00
                </div>
              ))}
            </div>

            {/* kolom per hari */}
            {HARI_LIST.map((d) => (
              <div
                key={d}
                className="relative border-l border-border"
                style={{ height: totalHeight }}
              >
                {hours.map((h) => (
                  <div
                    key={h}
                    className="absolute inset-x-0 border-t border-border/40"
                    style={{ top: (h - minHour) * HOUR_PX }}
                  />
                ))}

                {byHari[d].map((r) => {
                  const start = toMin(r.jam_mulai)!;
                  const end = toMin(r.jam_selesai) ?? start + DEFAULT_DURASI_MIN;
                  const top = ((start - minMin) / 60) * HOUR_PX;
                  const height = Math.max(((end - start) / 60) * HOUR_PX, 28);
                  return (
                    <div
                      key={r.id}
                      className="group absolute inset-x-1 overflow-hidden rounded-lg border border-accent/40 bg-accent/15 px-2 py-1.5"
                      style={{ top, height }}
                    >
                      <button
                        onClick={() => onHapus(r.id)}
                        aria-label="Hapus"
                        className="absolute right-1 top-1 hidden text-xs text-muted hover:text-red-400 group-hover:block"
                      >
                        ✕
                      </button>
                      <p className="text-[10px] font-medium tabular-nums text-accent">
                        {fmt(r.jam_mulai)}
                        {r.jam_selesai ? `–${fmt(r.jam_selesai)}` : ""}
                      </p>
                      <p className="truncate text-xs font-semibold leading-tight">
                        {r.mata_kuliah}
                      </p>
                      {r.ruang && (
                        <p className="truncate text-[10px] text-muted">
                          {r.ruang}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* matkul tanpa hari/jam */}
      {unplaced.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-muted">
            Belum ada hari/jam (gak muncul di grid)
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {unplaced.map((r) => (
              <li
                key={r.id}
                className="flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs"
              >
                <span>{r.mata_kuliah}</span>
                <button
                  onClick={() => onHapus(r.id)}
                  className="text-muted hover:text-red-400"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
