import React, { useCallback, useMemo } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function ParticleBackground() {
  const reduced = usePrefersReducedMotion();

  // tsparticles-slim is a trimmed build (no shapes/emitters we don't use) —
  // keeps the bundle small while still giving us the real particle engine.
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      // Both flags below stop the animation loop entirely when the tab is
      // hidden or the canvas scrolls out of view — real CPU/battery savings,
      // not just a visual pause.
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      detectRetina: true,
      background: { color: "transparent" },
      particles: {
        number: {
          value: 60,
          density: { enable: true, area: 900 },
        },
        color: { value: ["#38BDF8", "#2563EB"] },
        opacity: {
          value: { min: 0.15, max: 0.5 },
          animation: { enable: true, speed: 0.4, sync: false },
        },
        size: { value: { min: 1, max: 2.4 } },
        links: {
          enable: true,
          distance: 130,
          color: "#38BDF8",
          opacity: 0.12,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.35,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "bounce" },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          resize: true,
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.35 } },
        },
      },
    }),
    []
  );

  if (reduced) return null;

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={options}
      className="fixed inset-0 -z-[8] h-full w-full opacity-70"
    />
  );
}
