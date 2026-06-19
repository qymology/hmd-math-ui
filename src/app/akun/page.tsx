import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { AkunPanel } from "@/components/akun-panel";

export const metadata = {
  title: "Akun — HMDM FMIPA UI",
};

export default function AkunPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-14">
            <span className="block text-sm font-semibold tracking-[0.18em] text-accent">
              AKUN
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Akun kamu.
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              Atur kontribusi dan profil kuliahmu di Departemen Matematika UI.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-12">
          <AkunPanel />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
