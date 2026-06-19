import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { LoginPanel } from "@/components/login-panel";

export const metadata = {
  title: "Masuk — HMDM FMIPA UI",
};

export default function LoginPage() {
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
              Masuk ke HMDM.
            </h1>
            <p className="mt-4 max-w-xl text-muted">
              Masuk pakai email UI kamu untuk menambah soal dan mengatur profil
              kuliahmu di Departemen Matematika.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-6 py-12">
          <LoginPanel />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
