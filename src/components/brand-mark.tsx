// Emblem HMDM — kepalan maroon + 13 sinar emas + garis gerak.
// Stilisasi vektor mengikuti logo resmi (Grand Design 2026).
// Untuk fidelitas penuh: taruh file resmi di /public/logo-hmdm.svg lalu pakai <Image/>.
export function BrandMark({ className = "" }: { className?: string }) {
  // 13 sinar (= 13 unit: 7 departemen + 6 biro), memancar dari kepalan
  // melingkupi busur atas–kanan, mengikuti komposisi logo resmi.
  const rayCount: number = 13;
  const start = -168; // derajat (0 = kanan, searah jarum jam karena y ke bawah)
  const end = -8;
  const cx = 44;
  const cy = 46;
  const f = (n: number) => Number(n.toFixed(2));

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Logo HMDM"
    >
      <defs>
        <linearGradient id="hmdm-ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2c14e" />
          <stop offset="100%" stopColor="#e08a2b" />
        </linearGradient>
      </defs>

      {/* sinar emas */}
      <g
        stroke="url(#hmdm-ray)"
        strokeWidth="3"
        strokeLinecap="round"
      >
        {Array.from({ length: rayCount }).map((_, i) => {
          const t = rayCount === 1 ? 0 : i / (rayCount - 1);
          const angle = (start + t * (end - start)) * (Math.PI / 180);
          const r1 = 27;
          const r2 = i % 2 === 0 ? 49 : 43;
          return (
            <line
              key={i}
              x1={f(cx + r1 * Math.cos(angle))}
              y1={f(cy + r1 * Math.sin(angle))}
              x2={f(cx + r2 * Math.cos(angle))}
              y2={f(cy + r2 * Math.sin(angle))}
            />
          );
        })}
      </g>

      {/* kepalan (stilasi, outline ganda maroon) */}
      <g
        fill="none"
        stroke="var(--color-maroon-soft)"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* punggung tangan / buku jari */}
        <rect x="30" y="40" width="33" height="27" rx="7" />
        {/* ruas buku jari */}
        <line x1="38" y1="40" x2="38" y2="53" />
        <line x1="46" y1="40" x2="46" y2="53" />
        <line x1="55" y1="40" x2="55" y2="53" />
        {/* ibu jari melintang */}
        <path d="M30 55 q-6 1 -7 7 q0 6 7 6" />
        {/* pergelangan + garis gerak menjuntai ke kiri-bawah */}
        <path d="M33 67 L20 80" />
        <path d="M39 68 L27 82" />
        <path d="M46 68 L34 83" />
      </g>
    </svg>
  );
}
