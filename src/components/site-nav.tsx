"use client";

import Link from "next/link";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border/80 bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-3">
          <BrandMark className="h-9 w-9" />
          <div className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-bold tracking-tight">
              HMDM FMIPA UI
            </span>
            <span className="text-[11px] italic tracking-wide text-accent-soft">
              Bersatu Dobrak Limitasi
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className="rounded-full border border-accent/40 px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent/10"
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
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03]"
            >
              Akun
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03]"
            >
              Masuk
            </Link>
          )}
        </div>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border md:hidden"
        >
          <span className="text-lg">{open ? "✕" : "≡"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-bg/95 px-6 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-muted hover:text-fg"
              >
                {l.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-full border border-accent/40 px-4 py-2 text-center text-sm font-semibold text-accent"
              >
                Admin
              </Link>
            )}
            <Link
              href={session ? "/akun" : "/login"}
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-accent px-4 py-2 text-center text-sm font-semibold text-[#2a0d0d]"
            >
              {session ? "Akun" : "Masuk"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
