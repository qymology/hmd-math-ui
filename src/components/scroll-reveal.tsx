"use client";

import { useEffect } from "react";

// Scroll reveal global: amati semua [data-reveal], sembunyikan lalu munculkan
// saat masuk viewport. Progressive enhancement — tanpa JS konten tetap tampil.
export function ScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Viewport tidak wajar (embed/headless) → jangan sembunyikan apa pun.
    if (reduce || window.innerHeight < 200) return;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    for (const el of els) {
      const rect = el.getBoundingClientRect();
      // Elemen yang sudah terlihat saat load: jangan disembunyikan (hindari flash)
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) continue;
      el.classList.add("reveal-pre");
      io.observe(el);
    }

    return () => io.disconnect();
  }, []);

  return null;
}
