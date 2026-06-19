import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { JadwalPagePanel } from "@/components/jadwal-page-panel";

export const metadata = {
  title: "Jadwal Kuliah — HMDM FMIPA UI",
};

export default function JadwalPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <Link
              href="/akun"
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              ← Kembali ke Akun
            </Link>
            <span className="mt-6 block text-sm font-semibold tracking-[0.18em] text-accent">
              PERSONAL ASSISTANT
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Jadwal Kuliah
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              Atur dan lihat jadwal kuliahmu dalam tampilan mingguan. Cuma kamu
              yang bisa lihat.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-10">
          <JadwalPagePanel />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
