import React from "react";

export default function NoiseTexture() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[6] h-full w-full opacity-[0.035]"
    >
      <filter id="portfolio-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#portfolio-noise)" />
    </svg>
  );
}
