// Ikon line-art yang merepresentasikan fungsi tiap departemen/biro HMDM.
// Dipetakan lewat slug divisi (lihat src/lib/data.ts).

const paths: Record<string, React.ReactNode> = {
  // Aksioma — Advokasi & Kesejahteraan: timbangan keadilan
  aksioma: (
    <>
      <path d="M12 3v18" />
      <path d="M6 7h12" />
      <path d="M6 7l-3 6a3 3 0 0 0 6 0L6 7z" />
      <path d="M18 7l-3 6a3 3 0 0 0 6 0l-3-6z" />
      <path d="M8 21h8" />
    </>
  ),
  // Biner — Karier & Entrepreneur: koper kerja
  biner: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </>
  ),
  // Chart — Creativity in Harmony of Art: palet lukis
  chart: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.2 0-1 .8-1.5 1.7-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" />
      <circle cx="7.5" cy="11.5" r="1" />
      <circle cx="10.5" cy="7.5" r="1" />
      <circle cx="15.5" cy="8.5" r="1" />
    </>
  ),
  // Radian — Penalaran & Keilmuan: bohlam ide
  radian: (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z" />
    </>
  ),
  // Space — Sport Activities: piala
  space: (
    <>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4v1a3 3 0 0 0 3 3" />
      <path d="M17 6h3v1a3 3 0 0 1-3 3" />
      <path d="M12 13v4" />
      <path d="M8 21h8" />
      <path d="M9 21a3 3 0 0 1 6 0" />
    </>
  ),
  // Sampling — Sosial Masyarakat Peduli Lingkungan: tunas daun
  sampling: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7z" />
      <path d="M12 17c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" />
    </>
  ),
  // Simetri — Syiar Matematika Ar-Ruh Al-Islamiyah: kubah masjid + bulan
  simetri: (
    <>
      <path d="M5 21V12a7 7 0 0 1 14 0v9" />
      <path d="M5 21h14" />
      <path d="M9 21v-4a3 3 0 0 1 6 0v4" />
      <path d="M12 5V3" />
    </>
  ),
  // Exponent — Exploration, Regeneration, and Internal: kelompok orang
  exponent: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M16 5a3 3 0 0 1 0 6" />
      <path d="M17 14a6 6 0 0 1 4 6" />
    </>
  ),
  // Fungsi — Fundraising: koin
  fungsi: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  // Diskrit — Administrasi & Kesekretariatan: dokumen
  diskrit: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </>
  ),
  // Mean — Media, Entertainment, and Design: kamera
  mean: (
    <>
      <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h0a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  // Relasi — Hubungan Masyarakat & Publikasi: megafon
  relasi: (
    <>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M15 8a4 4 0 0 1 0 8" />
      <path d="M18 5a8 8 0 0 1 0 14" />
    </>
  ),
  // Variansi — Evaluasi Riset, Analisis & Manajemen: kaca pembesar + grafik
  variansi: (
    <>
      <path d="M5 20V11" />
      <path d="M10 20v-5" />
      <circle cx="15.5" cy="9.5" r="4.5" />
      <path d="M19 13l3 3" />
    </>
  ),
};

export function DivisiIcon({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[slug] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}
