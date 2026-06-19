import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { KontakForm } from "@/components/kontak-form";
import { kontak } from "@/lib/data";

export const metadata = {
  title: "Kontak — HMDM FMIPA UI 2026",
};

function ChannelRow({
  label,
  value,
  href,
  placeholder,
}: {
  label: string;
  value?: string;
  href?: string;
  placeholder?: string;
}) {
  const isi = value && value.trim().length > 0;
  return (
    <div className="border-b border-border py-5 last:border-0">
      <div className="text-xs font-semibold uppercase tracking-wide text-accent">
        {label}
      </div>
      {isi ? (
        href ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="mt-1.5 block font-display text-lg font-semibold transition-colors hover:text-accent"
          >
            {value}
          </a>
        ) : (
          <div className="mt-1.5 font-display text-lg font-semibold">{value}</div>
        )
      ) : (
        <div className="mt-1.5 text-sm italic text-muted">{placeholder}</div>
      )}
    </div>
  );
}

export default function KontakPage() {
  return (
    <>
      <SiteNav />
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="relative overflow-hidden border-b border-border bg-surface">
          <div className="cosmic-bg opacity-70" />
          <div className="relative mx-auto max-w-7xl px-6 py-16">
            <span className="text-sm font-semibold tracking-[0.18em] text-accent">
              KONTAK
            </span>
            <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Hubungi kami.
            </h1>
            <p className="mt-4 max-w-2xl text-muted">
              Punya pertanyaan, usulan, atau ingin berkolaborasi dengan HMDM
              FMIPA UI? Sampaikan lewat kanal di bawah ini.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Kanal */}
            <div>
              <h2 className="font-display text-2xl font-bold">Kanal resmi</h2>
              <div className="mt-6">
                <ChannelRow
                  label="Instagram"
                  value={kontak.instagramHandle}
                  href={kontak.instagram}
                />
                <ChannelRow
                  label="Email"
                  value={kontak.email}
                  href={kontak.email ? `mailto:${kontak.email}` : undefined}
                  placeholder="Email resmi akan ditampilkan di sini."
                />
                <ChannelRow label="Lokasi" value={kontak.lokasi} />
              </div>
            </div>

            {/* Form */}
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold">Kirim pesan</h2>
              <p className="mt-2 text-sm text-muted">
                Isi formulir dan pesanmu akan kami terima.
              </p>
              <div className="mt-6">
                <KontakForm email={kontak.email} instagram={kontak.instagram} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
