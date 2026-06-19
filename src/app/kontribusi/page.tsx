import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { AuthGate } from "@/components/auth-gate";
import { UploadSoalForm } from "@/components/upload-soal-form";

export const metadata = {
  title: "Tambah Soal — Database Radian — HMDM FMIPA UI",
};

export default function KontribusiPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <Link
              href="/database-radian"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              ← Kembali ke Database Radian
            </Link>
            <span className="mt-6 block text-sm font-semibold tracking-[0.18em] text-accent">
              KONTRIBUSI
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Tambah soal ke arsip.
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              Bantu sesama mahasiswa Matematika UI dengan membagikan soal ujian.
              File yang kamu unggah langsung tayang di Database Radian.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-12">
          <AuthGate>
            <UploadSoalForm />
          </AuthGate>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
