"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { ALLOWED_EMAIL_SUFFIX } from "@/lib/supabase";
import { JadwalEditor } from "@/components/jadwal-editor";

export function JadwalPagePanel() {
  const { session, isUi, loading } = useAuth();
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

  if (!isUi) {
    return (
      <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 text-sm text-amber-200">
        Fitur jadwal hanya untuk email UI (diakhiri {ALLOWED_EMAIL_SUFFIX}).
      </div>
    );
  }

  return <JadwalEditor />;
}
