"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/lib/auth-context";
import { ProkerEditor } from "@/components/admin/proker-editor";
import { DivisiEditor } from "@/components/admin/divisi-editor";

type Tab = "proker" | "divisi";

export default function AdminPage() {
  const { loading, session, email, isAdmin } = useAuth();
  const [tab, setTab] = useState<Tab>("proker");

  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-5xl px-6 py-12">
            <span className="text-sm font-semibold tracking-[0.18em] text-accent">
              PANEL PENGURUS
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-muted">
              Kelola konten detail program kerja dan departemen/biro — status,
              deskripsi, tautan pendaftaran, dan foto. Perubahan langsung tampil
              di situs.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 py-12">
          {loading ? (
            <p className="text-muted">Memeriksa akses…</p>
          ) : !session ? (
            <div className="rounded-2xl border border-border bg-surface-2 p-8 text-center">
              <h2 className="font-display text-xl font-bold">Perlu login</h2>
              <p className="mt-2 text-sm text-muted">
                Masuk dengan email pengurus (@ui.ac.id) untuk mengakses panel.
              </p>
              <Link
                href="/login"
                className="mt-6 inline-flex rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#2a0d0d]"
              >
                Masuk
              </Link>
            </div>
          ) : !isAdmin ? (
            <div className="rounded-2xl border border-border bg-surface-2 p-8 text-center">
              <h2 className="font-display text-xl font-bold">Akses ditolak</h2>
              <p className="mt-2 text-sm text-muted">
                Akun <span className="text-fg">{email}</span> belum terdaftar
                sebagai admin. Hubungi pengelola situs untuk didaftarkan.
              </p>
            </div>
          ) : (
            <>
              {/* Tab */}
              <div className="flex gap-2 border-b border-border">
                {(
                  [
                    ["proker", "Program Kerja"],
                    ["divisi", "Departemen & Biro"],
                  ] as [Tab, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setTab(key)}
                    className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                      tab === key
                        ? "border-accent text-accent"
                        : "border-transparent text-muted hover:text-fg"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-border bg-surface-2 p-6 sm:p-8">
                {tab === "proker" ? <ProkerEditor /> : <DivisiEditor />}
              </div>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
