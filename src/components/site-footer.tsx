import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border bg-surface">
      <div className="hairline-gold absolute inset-x-0 top-0" />
      {/* glow ambient lembut */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42rem_18rem_at_18%_0%,rgba(140,29,36,0.22),transparent_65%)]"
        aria-hidden="true"
      />
      {/* wordmark hantu di latar */}
      <div
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[11rem] font-bold italic leading-none tracking-tight text-fg/[0.025] md:text-[15rem]"
        aria-hidden="true"
      >
        HMDM
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10" />
            <span className="font-display font-bold tracking-tight">
              HMDM FMIPA UI 2026
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Himpunan Mahasiswa Departemen Matematika, FMIPA Universitas
            Indonesia.{" "}
            <em className="not-italic font-display italic text-accent-soft">
              Bersatu Dobrak Limitasi.
            </em>
          </p>

          {/* ikon sosial interaktif */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.instagram.com/hmdmathui/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @hmdmathui"
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-bg/40 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-[0_8px_20px_-8px_rgba(227,182,87,0.35)] motion-reduce:transition-none"
            >
              <InstagramIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href="mailto:hmdmathui@gmail.com"
              aria-label="Email HMDM"
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-bg/40 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent hover:shadow-[0_8px_20px_-8px_rgba(227,182,87,0.35)] motion-reduce:transition-none"
            >
              <MailIcon className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-accent-soft">
            Navigasi
          </h4>
          <ul className="mt-5 space-y-2.5 text-sm text-muted">
            <li>
              <Link href="/tentang" className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-fg">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link href="/struktur" className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-fg">
                Struktur Organisasi
              </Link>
            </li>
            <li>
              <Link href="/database-radian" className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-fg">
                Database Radian
              </Link>
            </li>
            <li>
              <Link href="/kontribusi" className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-fg">
                Kontribusi Soal
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold tracking-wide text-accent-soft">
            Terhubung
          </h4>
          <ul className="mt-5 space-y-2.5 text-sm text-muted">
            <li>
              <a
                href="https://www.instagram.com/hmdmathui/"
                target="_blank"
                rel="noreferrer"
                className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-fg"
              >
                Instagram @hmdmathui
              </a>
            </li>
            <li>
              <a
                href="mailto:hmdmathui@gmail.com"
                className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-fg"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-muted sm:flex-row">
          <span>
            © {new Date().getFullYear()} HMDM FMIPA UI. Mendobrak Bersama HMDM
            2026.
          </span>
          <span>Depok, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
