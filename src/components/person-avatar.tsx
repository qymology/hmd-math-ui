"use client";

import { useState } from "react";

export function PersonAvatar({
  foto,
  nama,
  iconClassName = "h-10 w-10 text-muted",
}: {
  foto?: string;
  nama?: string;
  iconClassName?: string;
}) {
  const [broken, setBroken] = useState(false);

  if (foto && !broken) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={foto}
        alt={nama ?? "Foto pengurus"}
        className="h-full w-full object-cover"
        onError={() => setBroken(true)}
      />
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={iconClassName} fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0z" />
    </svg>
  );
}
