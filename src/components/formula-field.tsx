"use client";

import { useEffect, useMemo, useRef } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

// Rumus dekoratif: klasik + nuansa Statistika/Aktuaria yang dinaungi Matematika UI.
type Item = {
  tex: string;
  top: string;
  left: string;
  size: number; // rem
  rotate: number; // deg
};

// Sebaran padat & merata: grid 6×5 berjenjang, campur rumus utuh + notasi tunggal
// (π, ∇, ∫, Σ, λ, ∂, ℵ₀, ∮, dll.) supaya seluruh hero terisi tanpa ada yang bertabrakan.
// Rumus panjang ditaruh di kolom interior; notasi tunggal mengisi tepi & sela.
const items: Item[] = [
  // Baris 1 (top 9%)
  { tex: "\\pi", top: "9%", left: "7%", size: 1.8, rotate: -5 },
  { tex: "e^{i\\pi} + 1 = 0", top: "9%", left: "24%", size: 1.4, rotate: 3 },
  { tex: "\\nabla", top: "9%", left: "40%", size: 1.7, rotate: -3 },
  { tex: "\\cos^2\\theta + \\sin^2\\theta = 1", top: "9%", left: "58%", size: 1.2, rotate: 4 },
  { tex: "\\partial", top: "9%", left: "73%", size: 1.7, rotate: -4 },
  { tex: "\\binom{n}{k}", top: "9%", left: "88%", size: 1.6, rotate: 5 },
  // Baris 2 (top 27%, offset)
  { tex: "\\Gamma(n) = (n-1)!", top: "27%", left: "13%", size: 1.3, rotate: -3 },
  { tex: "\\sum", top: "27%", left: "31%", size: 1.9, rotate: 4 },
  { tex: "\\det(A - \\lambda I) = 0", top: "27%", left: "49%", size: 1.3, rotate: -4 },
  { tex: "\\infty", top: "27%", left: "65%", size: 1.8, rotate: 3 },
  { tex: "\\zeta(s) = \\sum n^{-s}", top: "27%", left: "81%", size: 1.2, rotate: -3 },
  { tex: "\\lambda", top: "27%", left: "94%", size: 1.7, rotate: 5 },
  // Baris 3 (top 45%)
  { tex: "\\int", top: "45%", left: "7%", size: 1.9, rotate: -4 },
  { tex: "a^2 + b^2 = c^2", top: "45%", left: "24%", size: 1.3, rotate: 3 },
  { tex: "\\aleph_0", top: "45%", left: "40%", size: 1.7, rotate: -5 },
  { tex: "\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}", top: "45%", left: "58%", size: 1.2, rotate: 4 },
  { tex: "\\prod", top: "45%", left: "74%", size: 1.8, rotate: -3 },
  { tex: "\\mathbb{R}", top: "45%", left: "88%", size: 1.7, rotate: 4 },
  // Baris 4 (top 63%, offset)
  { tex: "\\forall x", top: "63%", left: "13%", size: 1.5, rotate: -4 },
  { tex: "\\lim_{n\\to\\infty}\\left(1+\\tfrac1n\\right)^n = e", top: "63%", left: "33%", size: 1.2, rotate: 3 },
  { tex: "\\otimes", top: "63%", left: "51%", size: 1.7, rotate: -3 },
  { tex: "\\sigma^2 = E[X^2] - (E[X])^2", top: "63%", left: "70%", size: 1.2, rotate: 4 },
  { tex: "\\exists", top: "63%", left: "85%", size: 1.7, rotate: -5 },
  { tex: "\\in", top: "63%", left: "95%", size: 1.6, rotate: 3 },
  // Baris 5 (top 81%)
  { tex: "dx", top: "81%", left: "7%", size: 1.6, rotate: -3 },
  { tex: "\\nabla \\cdot \\mathbf{F} = 0", top: "81%", left: "24%", size: 1.3, rotate: 4 },
  { tex: "\\subset", top: "81%", left: "40%", size: 1.6, rotate: -4 },
  { tex: "f(x) = \\sum a_n x^{n}", top: "81%", left: "57%", size: 1.3, rotate: 3 },
  { tex: "\\mu", top: "81%", left: "72%", size: 1.8, rotate: -5 },
  { tex: "\\lim_{x \\to 0}\\tfrac{\\sin x}{x} = 1", top: "81%", left: "88%", size: 1.3, rotate: 4 },
];

export function FormulaField() {
  const ref = useRef<HTMLDivElement>(null);

  const html = useMemo(
    () =>
      items.map((it) => ({
        ...it,
        __html: katex.renderToString(it.tex, {
          throwOnError: false,
          displayMode: false,
        }),
      })),
    []
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return; // sentuh / reduced motion → tetap samar & statis

    let raf = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.setProperty("--mx", `${tx}px`);
          el.style.setProperty("--my", `${ty}px`);
          raf = 0;
        });
      }
    };

    el.style.setProperty("--active", "1");
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="formula-field" aria-hidden="true">
      {/* lapisan dasar: rumus ter-etsa samar di mana-mana */}
      <div className="formula-layer formula-base">
        {html.map((it, i) => (
          <span
            key={`b-${i}`}
            style={{
              top: it.top,
              left: it.left,
              fontSize: `${it.size}rem`,
              transform: `translate(-50%, -50%) rotate(${it.rotate}deg)`,
            }}
            dangerouslySetInnerHTML={{ __html: it.__html }}
          />
        ))}
      </div>

      {/* lapisan tersingkap: lebih terang, hanya tampak di sekitar kursor */}
      <div className="formula-layer formula-reveal">
        {html.map((it, i) => (
          <span
            key={`r-${i}`}
            style={{
              top: it.top,
              left: it.left,
              fontSize: `${it.size}rem`,
              transform: `translate(-50%, -50%) rotate(${it.rotate}deg)`,
            }}
            dangerouslySetInnerHTML={{ __html: it.__html }}
          />
        ))}
      </div>

      {/* glow emas yang mengikuti kursor */}
      <div className="formula-glow" />
    </div>
  );
}
