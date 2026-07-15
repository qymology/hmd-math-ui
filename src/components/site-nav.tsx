"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { useAuth } from "@/lib/auth-context";

const links = [
  { href: "/tentang", label: "Tentang" },
  { href: "/struktur", label: "Struktur" },
  { href: "/program-kerja", label: "Program Kerja" },
  { href: "/database-radian", label: "Database Radian" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { session, email, isAdmin, loading } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Kontainer nav: melebar penuh saat di atas, mengambang jadi pil glass saat scroll */}
      <div
        className={`mx-auto transition-all duration-300 ${
          scrolled ? "max-w-6xl px-3 pt-3 sm:px-4" : "max-w-none px-0 pt-0"
        }`}
        style={{ transitionTimingFunction: "var(--ease-smooth)" }}
      >
        <nav
          className={`flex items-center justify-between px-6 transition-all duration-300 ${
            scrolled
              ? "glass h-14 rounded-2xl"
              : "h-16 border-b border-transparent bg-transparent"
          }`}
          style={{ transitionTimingFunction: "var(--ease-smooth)" }}
        >
          <Link href="/" className="group flex items-center gap-3">
            <BrandMark
              className={`transition-all duration-300 ${
                scrolled ? "h-8 w-8" : "h-9 w-9"
              }`}
            />
            <div className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-bold tracking-tight">
                HMDM FMIPA UI
              </span>
              <span className="text-[11px] italic tracking-wide text-accent-soft">
                Bersatu Dobrak Limitasi
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                  isActive(l.href) ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {l.label}
                {/* indikator aktif: titik emas kecil di bawah label */}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-accent transition-opacity duration-200 ${
                    isActive(l.href) ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            ))}

            <div className="ml-4 flex items-center gap-2.5">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="btn-ghost px-4 py-2 text-sm text-accent"
                >
                  Admin
                </Link>
              )}
              {loading ? (
                <span className="h-9 w-20 rounded-full bg-surface-2" />
              ) : session ? (
                <Link
                  href="/akun"
                  title={email ?? undefined}
                  className="btn-gold px-4 py-2 text-sm"
                >
                  Akun
                </Link>
              ) : (
                <Link href="/login" className="btn-gold px-4 py-2 text-sm">
                  Masuk
                </Link>
              )}
            </div>
          </div>

          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/60 backdrop-blur transition-colors hover:border-accent/40 md:hidden"
          >
            <span className="text-lg">{open ? "✕" : "≡"}</span>
          </button>
        </nav>

        {open && (
          <div
            className={`mt-2 px-6 py-4 md:hidden ${
              scrolled
                ? "glass rounded-2xl"
                : "border-y border-border bg-bg/95 backdrop-blur-md"
            }`}
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm transition-colors ${
                    isActive(l.href)
                      ? "bg-surface-2 text-fg"
                      : "text-muted hover:bg-surface-2/60 hover:text-fg"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="btn-ghost mt-2 px-4 py-2.5 text-center text-sm text-accent"
                >
                  Admin
                </Link>
              )}
              <Link
                href={session ? "/akun" : "/login"}
                onClick={() => setOpen(false)}
                className="btn-gold mt-1.5 px-4 py-2.5 text-center text-sm"
              >
                {session ? "Akun" : "Masuk"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
