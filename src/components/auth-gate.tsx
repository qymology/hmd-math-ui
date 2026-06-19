"use client";

import { useAuth } from "@/lib/auth-context";
import { ALLOWED_EMAIL_SUFFIX } from "@/lib/supabase";
import { MagicLinkForm } from "@/components/magic-link-form";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { session, email, isUi, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
        Memuat…
      </div>
    );
  }

  // Sudah login tapi bukan email UI → tolak halus.
  if (session && !isUi) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8">
        <h3 className="font-display text-lg font-bold">Email belum sesuai</h3>
        <p className="mt-2 text-sm text-muted">
          Kamu masuk sebagai <span className="text-fg">{email}</span>. Upload soal
          hanya untuk email UI (diakhiri {ALLOWED_EMAIL_SUFFIX}).
        </p>
        <button
          onClick={signOut}
          className="mt-5 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-surface-2"
        >
          Keluar & coba email lain
        </button>
      </div>
    );
  }

  // Sudah login & email UI valid → tampilkan konten (form upload).
  if (session) {
    return (
      <div>
        <div className="mb-6 flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm">
          <span className="text-muted">
            Masuk sebagai <span className="text-fg">{email}</span>
          </span>
          <button
            onClick={signOut}
            className="text-muted transition-colors hover:text-accent"
          >
            Keluar
          </button>
        </div>
        {children}
      </div>
    );
  }

  // Belum login → form magic link.
  return <MagicLinkForm title="Masuk untuk menambah soal" />;
}
