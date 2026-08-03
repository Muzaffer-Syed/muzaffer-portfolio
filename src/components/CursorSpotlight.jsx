import React, { useEffect, useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function CursorSpotlight() {
  const spotRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    // Skip entirely on touch-only devices — there's no cursor to follow.
    if (window.matchMedia("(hover: none)").matches) return;

    const el = spotRef.current;
    if (!el) return;

    let raf = null;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const apply = () => {
      el.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
      raf = null;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (raf === null) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-[5] hidden h-[440px] w-[440px] rounded-full opacity-[0.15] mix-blend-screen will-change-transform md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(56,189,248,0.9) 0%, rgba(37,99,235,0.4) 35%, transparent 70%)",
      }}
    />
  );
}
