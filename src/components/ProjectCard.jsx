import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, Check, Users } from "lucide-react";
import GlassCard from "./GlassCard";
import DeviceMockup from "./DeviceMockup";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProjectCard({ project, index }) {
  const {
    title,
    category,
    tagline,
    description,
    role,
    features,
    contributions,
    tech,
    Icon,
    image,
    device,
    demo,
    code,
    codeLabel,
    isTeamProject,
  } = project;
  const reduced = usePrefersReducedMotion();
  const cardRef = useRef(null);

  // 3D tilt driven by pointer position within the card.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 });

  // Glare highlight that follows the pointer.
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(56,189,248,0.18), transparent 60%)`
  );

  const handleMouseMove = (e) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * 10);
    rotateX.set((0.5 - py) * 10);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      custom={index}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: reduced ? 0 : springX,
          rotateY: reduced ? 0 : springY,
          transformStyle: "preserve-3d",
        }}
        className="group h-full"
      >
        <GlassCard className="relative flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-500/10 group-hover:[box-shadow:0_0_0_1px_rgba(56,189,248,0.35),0_0_45px_-10px_rgba(56,189,248,0.45)]">
          {/* pointer-tracked glare */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: glareBackground }}
          />

          {/* preview banner: real screenshot in a device mockup, or an icon fallback */}
          <div className="relative flex min-h-[15rem] items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-blue-500/10 px-6 py-7">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:24px_24px]" />

            {category && (
              <span className="absolute left-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-300 backdrop-blur-md">
                {category}
              </span>
            )}

            {image ? (
              <div className="relative z-[1] w-full [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover:[&_img]:scale-[1.06]">
                <DeviceMockup image={image} alt={`${title} preview`} device={device} />
              </div>
            ) : (
              <Icon
                size={44}
                className="relative text-cyan-300/70 transition-transform duration-500 group-hover:scale-110"
              />
            )}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
              {isTeamProject && (
                <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-200">
                  👥 Team Project
                </span>
              )}
            </div>
            <p className="mt-1 text-sm font-medium text-cyan-300">{tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>

            {role && (
              <p className="mt-3 text-xs text-slate-500">
                <span className="font-medium text-slate-400">My Role — </span>
                {role}
              </p>
            )}

            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-slate-500">
              {contributions ? "My Contributions" : "Key Features"}
            </p>
            <ul className="mt-2 space-y-1.5">
              {(contributions ?? features).slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-slate-400">
                  <Check size={13} className="mt-0.5 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-1 flex-wrap content-start gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-105"
                >
                  Live Demo
                  <ExternalLink size={14} />
                </a>
              )}
              <a
                href={code}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/[0.08] ${
                  demo ? "flex-1" : "w-full"
                }`}
              >
                {isTeamProject ? (
                  <>
                    🔗 {codeLabel ?? "Team Repository"}
                    <Users size={14} />
                  </>
                ) : (
                  <>
                    GitHub
                    <Github size={14} />
                  </>
                )}
              </a>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
