"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { MagicLinkForm } from "@/components/magic-link-form";

export function LoginPanel() {
  const { session, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (session) router.replace("/akun");
  }, [session, router]);

  if (loading || session) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
        Memuat…
      </div>
    );
  }

  return <MagicLinkForm />;
}
