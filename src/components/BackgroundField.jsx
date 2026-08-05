import React from "react";
import { motion } from "framer-motion";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function BackgroundField() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base">
      {/* base grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />

      {/* aurora — slow-drifting conic bands across the top of the page */}
      <motion.div
        className="absolute left-1/2 top-[-30%] h-[70rem] w-[70rem] -translate-x-1/2 opacity-40"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(37,99,235,0.25), rgba(56,189,248,0.2), rgba(37,99,235,0.15), rgba(56,189,248,0.25), rgba(37,99,235,0.25))",
          filter: "blur(90px)",
        }}
        animate={reduced ? {} : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      />

      {/* soft floating blobs */}
      <motion.div
        className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-gradient-to-br from-blue-600/30 via-cyan-500/15 to-transparent blur-[110px]"
        animate={reduced ? {} : { y: [0, 40, 0], x: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-gradient-to-br from-cyan-500/25 via-blue-500/15 to-transparent blur-[120px]"
        animate={reduced ? {} : { y: [0, -30, 0], x: [0, -25, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-blue-500/15 via-cyan-400/15 to-transparent blur-[110px]"
        animate={reduced ? {} : { y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* vignette to keep edges dark and content readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0B1120_100%)]" />
    </div>
  );
}
