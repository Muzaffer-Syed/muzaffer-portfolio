import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, ChevronDown } from "lucide-react";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import { PROJECTS } from "../data/projects";
import { gsap, ScrollTrigger } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

const TIMELINE = [
  {
    id: "education",
    label: "Education",
    title: "B.E. Computer Science Engineering",
    meta: "Visvesvaraya Technological University (VTU) · 2022 Scheme",
    detail:
      "Currently in the 4th semester, building a foundation in software engineering while working on real-world projects alongside coursework.",
    Icon: GraduationCap,
  },
  ...PROJECTS.map((p) => ({
    id: p.title,
    label: p.isTeamProject ? "Team Project" : "Project",
    title: p.title,
    meta: p.tagline,
    detail: p.description,
    Icon: p.Icon,
  })),
];

function TimelineItem({ item, index }) {
  const [open, setOpen] = useState(false);
  const { label, title, meta, detail, Icon } = item;
  const isRight = index % 2 === 1;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      custom={index}
      className="relative grid grid-cols-1 gap-4 pb-10 md:grid-cols-2 md:gap-8 md:pb-14"
    >
      {/* node, centered on the spine (desktop only) */}
      <div className="absolute left-6 top-0 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/30 bg-base bg-gradient-to-br from-blue-500/25 to-cyan-400/25 text-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.25)] md:left-1/2">
        <Icon size={18} />
      </div>

      {/* left column */}
      <div className={`pl-16 md:pl-0 ${isRight ? "md:col-start-1" : ""}`}>
        {!isRight && <TimelineCard {...{ label, title, meta, detail, open, setOpen }} align="right" />}
      </div>

      {/* right column */}
      <div className="pl-16 md:col-start-2 md:pl-0">
        {isRight && <TimelineCard {...{ label, title, meta, detail, open, setOpen }} align="left" />}
      </div>
    </motion.div>
  );
}

function TimelineCard({ label, title, meta, detail, open, setOpen, align }) {
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="w-full text-left"
      aria-expanded={open}
    >
      <GlassCard
        className={`p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.05] sm:p-6 ${
          align === "right" ? "md:text-right" : "md:text-left"
        }`}
      >
        <div className={`flex items-start justify-between gap-4 ${align === "right" ? "md:flex-row-reverse" : ""}`}>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
              {label}
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{meta}</p>
          </div>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="mt-1 shrink-0 text-slate-500"
          >
            <ChevronDown size={18} />
          </motion.span>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-400">
                {detail}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </button>
  );
}

export default function Timeline() {
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !trackRef.current || !fillRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(fillRef.current, { scaleY: 0, transformOrigin: "top" });
      gsap.to(fillRef.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top 65%",
          end: "bottom 75%",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="journey" className="relative px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Journey"
          title="Education, then a lot of building"
          subtitle="Tap any milestone to see more. From coursework to shipped products."
        />

        <div ref={trackRef} className="relative">
          {/* static track */}
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 md:left-1/2" />
          {/* scroll-filled progress line */}
          <div
            ref={fillRef}
            className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-blue-400 to-transparent md:left-1/2"
          />

          {TIMELINE.map((item, i) => (
            <TimelineItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
