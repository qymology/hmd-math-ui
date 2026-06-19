"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { ALLOWED_EMAIL_SUFFIX } from "@/lib/supabase";
import { ProfilForm } from "@/components/profil-form";

export function AkunPanel() {
  const { session, email, isUi, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !session) router.replace("/login");
  }, [loading, session, router]);

  if (loading || !session) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
        Memuat…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-2xl border border-border bg-surface px-5 py-4">
        <div>
          <p className="text-xs text-muted">Masuk sebagai</p>
          <p className="font-medium">{email}</p>
        </div>
        <button
          onClick={async () => {
            await signOut();
            router.replace("/");
          }}
          className="rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-surface-2"
        >
          Keluar
        </button>
      </div>

      {!isUi && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-200">
          Email kamu bukan email UI (diakhiri {ALLOWED_EMAIL_SUFFIX}). Beberapa
          fitur seperti upload soal hanya untuk email UI.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/kontribusi"
          className="group block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
        >
          <h3 className="font-display text-lg font-bold">Tambah Soal</h3>
          <p className="mt-1 text-sm text-muted">
            Unggah soal ujian ke Database Radian.
          </p>
        </Link>

        {isUi && (
          <Link
            href="/akun/jadwal"
            className="group block rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
          >
            <h3 className="font-display text-lg font-bold">
              Lihat Jadwal{" "}
              <span className="text-accent transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </h3>
            <p className="mt-1 text-sm text-muted">
              Jadwal kuliah mingguanmu dalam tampilan grid.
            </p>
          </Link>
        )}
      </div>

      {isUi && <ProfilForm />}
    </div>
  );
}
