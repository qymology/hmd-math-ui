"use client";

import { useState } from "react";
import {
  supabase,
  isAllowedLoginEmail,
  ALLOWED_EMAIL_SUFFIX,
} from "@/lib/supabase";

export function MagicLinkForm({
  title = "Masuk dengan email UI",
  subtitle = "Khusus mahasiswa Matematika UI. Masukkan email UI kamu — kami kirim link masuk ke inbox-nya.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function kirimLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const target = email.trim().toLowerCase();
    if (!isAllowedLoginEmail(target)) {
      setError(`Gunakan email UI kamu (diakhiri ${ALLOWED_EMAIL_SUFFIX}).`);
      return;
    }
    setSending(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: target,
      options: { emailRedirectTo: window.location.href },
    });
    setSending(false);
    if (error) setError(error.message);
    else setSent(true);
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-8">
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm text-muted">{subtitle}</p>

      {sent ? (
        <div className="mt-6 rounded-xl border border-accent/40 bg-accent/10 p-5 text-sm">
          <p className="font-semibold text-accent">Cek email kamu</p>
          <p className="mt-1 text-fg/90">
            Link masuk sudah dikirim ke{" "}
            <span className="font-medium">{email}</span>. Buka email itu dan klik
            link-nya untuk masuk.
          </p>
          <button
            onClick={() => setSent(false)}
            className="mt-3 text-xs text-muted underline hover:text-accent"
          >
            Pakai email lain
          </button>
        </div>
      ) : (
        <form onSubmit={kirimLink} className="mt-6 space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={`nama@${ALLOWED_EMAIL_SUFFIX}`}
            className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent/60"
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-full bg-accent py-3.5 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {sending ? "Mengirim…" : "Kirim Link Masuk"}
          </button>
        </form>
      )}
    </div>
  );
}
