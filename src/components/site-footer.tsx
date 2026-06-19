import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10" />
            <span className="font-display font-bold tracking-tight">
              HMDM FMIPA UI 2026
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Himpunan Mahasiswa Departemen Matematika, FMIPA Universitas
            Indonesia.{" "}
            <em className="not-italic font-display italic text-accent-soft">
              Bersatu Dobrak Limitasi.
            </em>
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold">Navigasi</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li><Link href="/tentang" className="hover:text-fg">Tentang Kami</Link></li>
            <li><Link href="/struktur" className="hover:text-fg">Struktur Organisasi</Link></li>
            <li><Link href="/database-radian" className="hover:text-fg">Database Radian</Link></li>
            <li><Link href="/kontribusi" className="hover:text-fg">Kontribusi Soal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold">Terhubung</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a href="https://www.instagram.com/hmdmathui/" target="_blank" rel="noreferrer" className="hover:text-fg">
                Instagram @hmdmathui
              </a>
            </li>
            <li>
              <a href="mailto:hmdmathui@gmail.com" className="hover:text-fg">Email</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} HMDM FMIPA UI. Mendobrak Bersama HMDM 2026.</span>
          <span>Depok, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
