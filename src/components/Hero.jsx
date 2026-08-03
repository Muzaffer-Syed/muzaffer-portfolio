import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, ChevronDown } from "lucide-react";
import { SOCIALS, CONTACT } from "../data/socials";
import FloatingTechIcons from "./FloatingTechIcons";
import MagneticButton from "./MagneticButton";
import useTypewriter from "../hooks/useTypewriter";
import { gsap } from "../lib/gsap";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const ROLES = [
  "I build fast, thoughtful web products.",
  "I build AI-powered safety tools.",
  "I build luxury e-commerce experiences.",
  "I turn ideas into shipped products.",
];

export default function Hero() {
  const contentRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const typed = useTypewriter(ROLES);

  useEffect(() => {
    if (reduced || !contentRef.current) return;
    // Gentle parallax: hero content drifts up and fades as the user scrolls past it.
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      <FloatingTechIcons />
      <div ref={contentRef} className="mx-auto grid w-full max-w-6xl items-center gap-12">
        <div className="mx-auto max-w-3xl text-center">
          {/* floating profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mb-6 h-28 w-28 sm:h-32 sm:w-32"
          >
            <motion.div
              animate={reduced ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full"
            >
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 opacity-60 blur-md" />
              <img
                src="/profile/syed.jpg"
                alt="Syed Muzaffer Hussain"
                width={128}
                height={128}
                loading="eager"
                decoding="async"
                className="relative h-full w-full rounded-full border-2 border-white/20 object-cover shadow-2xl"
              />
              <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-base bg-emerald-400" />
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0}
            className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-cyan-300 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            available for new opportunities
          </motion.div>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={1}
            className="mb-3 text-lg text-slate-400"
          >
            Hey, I'm
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={2}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
              Syed Muzaffer{" "}
            </span>
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-[gradient-shift_6s_ease_infinite]">
              Hussain
            </span>
          </motion.h1>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={3}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-200">
              Full Stack Developer
            </span>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-200">
              AI Enthusiast
            </span>
          </motion.div>

          {/* typewriter line */}
          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={4}
            className="mx-auto mt-6 h-7 max-w-xl font-mono text-sm text-slate-300 sm:text-base"
            aria-live="polite"
          >
            {typed}
            <span className="ml-0.5 inline-block h-4 w-[2px] -translate-y-0.5 animate-pulse bg-cyan-400 align-middle" />
          </motion.p>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={5}
            className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            From resilient backends to interfaces people enjoy using — and I
            like teaching machines to make them smarter.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={6}
            className="mt-4 flex items-center justify-center gap-1.5 text-sm text-slate-500"
          >
            <MapPin size={14} />
            {CONTACT.location}
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={7}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-500/25 transition-shadow duration-300 hover:shadow-cyan-400/30"
            >
              View My Work
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.08]"
            >
              Get In Touch
            </MagneticButton>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={8}
            className="mt-12 flex items-center justify-center gap-5"
          >
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* animated scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-slate-500 transition-colors hover:text-cyan-300"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.span
          animate={reduced ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
