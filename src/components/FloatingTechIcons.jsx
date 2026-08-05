import React from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiTailwindcss,
  SiGit,
  SiDocker,
} from "react-icons/si";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const ICONS = [
  { Icon: SiReact, color: "#38BDF8", top: "10%", left: "7%", size: 32, duration: 7 },
  { Icon: SiNodedotjs, color: "#4ADE80", top: "38%", left: "3%", size: 28, duration: 8.5 },
  { Icon: SiPython, color: "#60A5FA", top: "66%", left: "8%", size: 30, duration: 6.5 },
  { Icon: SiMongodb, color: "#4ADE80", top: "14%", left: "91%", size: 28, duration: 9 },
  { Icon: SiTailwindcss, color: "#22D3EE", top: "42%", left: "95%", size: 26, duration: 7.5 },
  { Icon: SiGit, color: "#F97316", top: "70%", left: "90%", size: 28, duration: 8 },
  { Icon: SiDocker, color: "#38BDF8", top: "88%", left: "50%", size: 26, duration: 7.2 },
];

export default function FloatingTechIcons() {
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] hidden lg:block"
    >
      {ICONS.map(({ Icon, color, top, left, size, duration }, i) => (
        <motion.div
          key={i}
          className="absolute flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md"
          style={{ top, left }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 0.85, y: [0, -16, 0] }}
          transition={{
            opacity: { duration: 1, delay: 0.6 + i * 0.1 },
            y: { duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 },
          }}
        >
          <Icon size={size} color={color} />
        </motion.div>
      ))}
    </div>
  );
}
