import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { ScrollReveal } from "@/components/scroll-reveal";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HMDM FMIPA UI 2026 — Bersatu Dobrak Limitasi",
  description:
    "Himpunan Mahasiswa Departemen Matematika FMIPA Universitas Indonesia 2026. Bersatu Dobrak Limitasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
        <ScrollReveal />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
