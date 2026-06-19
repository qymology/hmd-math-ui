"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isUiEmail } from "@/lib/supabase";

type AuthState = {
  session: Session | null;
  email: string | null;
  isUi: boolean;
  isAdmin: boolean;
  loading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const email = session?.user?.email ?? null;

  // Cek status admin terhadap tabel `admins` (aman bila tabel belum ada).
  useEffect(() => {
    let aktif = true;
    if (!email) {
      setIsAdmin(false);
      return;
    }
    (async () => {
      try {
        const { data, error } = await supabase
          .from("admins")
          .select("email")
          .eq("email", email)
          .maybeSingle();
        if (aktif) setIsAdmin(!error && !!data);
      } catch {
        if (aktif) setIsAdmin(false);
      }
    })();
    return () => {
      aktif = false;
    };
  }, [email]);

  return (
    <AuthContext.Provider
      value={{
        session,
        email,
        isUi: isUiEmail(email),
        isAdmin,
        loading,
        signOut: async () => {
          await supabase.auth.signOut();
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return ctx;
}
