import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { BankSoalBrowser } from "@/components/bank-soal-browser";

export const metadata = {
  title: "Database Radian — HMDM FMIPA UI",
};

export default function DatabaseRadianPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-14 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-sm font-semibold tracking-[0.18em] text-accent">
                ARSIP SOAL · DEPARTEMEN RADIAN
              </span>
              <h1 className="mt-3 font-display text-4xl font-bold italic md:text-5xl">
                Database Radian
              </h1>
              <p className="mt-4 max-w-xl text-muted">
                Arsip soal ujian Departemen Matematika UI. Saring dan cari soal
                yang kamu butuhkan dalam hitungan detik.
              </p>
            </div>
            <Link
              href="/kontribusi"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#2a0d0d] transition-transform hover:scale-[1.03]"
            >
              + Tambah Soal
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12">
          <BankSoalBrowser />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
