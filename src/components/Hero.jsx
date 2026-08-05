import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SOCIALS, CONTACT } from "../data/socials";
import FloatingTechIcons from "./FloatingTechIcons";
import MagneticButton from "./MagneticButton";
import useTypewriter from "../hooks/useTypewriter";
import { gsap, ScrollTrigger } from "../lib/gsap";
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

const HERO_IMAGE_SRC = "/profile/syed-hero.jpg";

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const typed = useTypewriter(ROLES);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const revealCanvasRef = useRef(null);
  const maskCanvasRef = useRef(null);
  const circleRef = useRef(null);
  const scrollHintRef = useRef(null);

  const imgRef = useRef(null);
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  const [imgLoaded, setImgLoaded] = useState(false);

  // Draw the source photo into the main canvas at a given zoom/pan amount.
  // This is a single real photo, cinematically zoomed via scroll — not a
  // frame sequence, since no video footage exists to switch between.
  const renderFrame = (progress) => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img || !img.complete) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const zoom = 1 + progress * 0.16;
    const baseScale = Math.max(w / img.width, h / img.height) * zoom;
    const drawW = img.width * baseScale;
    const drawH = img.height * baseScale;
    const x = (w - drawW) / 2;
    const y = (h - drawH) / 2 - progress * 24;

    ctx.drawImage(img, x, y, drawW, drawH);
  };

  const renderReveal = () => {
    const canvas = revealCanvasRef.current;
    const mask = maskCanvasRef.current;
    const img = imgRef.current;
    if (!canvas || !mask || !img || !img.complete) return;
    const ctx = canvas.getContext("2d");
    const maskCtx = mask.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    if (!w || !h) return;

    // Only active in the final stretch of the scroll — a "cinematic
    // spotlight" that reveals a color-graded pass of the same photo.
    if (progressRef.current < 0.72) {
      ctx.clearRect(0, 0, w, h);
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.fillStyle = "black";
      maskCtx.fillRect(0, 0, w, h);
      return;
    }

    maskCtx.globalCompositeOperation = "source-over";
    maskCtx.fillStyle = "rgba(0,0,0,0.06)";
    maskCtx.fillRect(0, 0, w, h);

    const { x: mx, y: my } = mouseRef.current;
    if (mx >= 0 && my >= 0) {
      maskCtx.globalCompositeOperation = "destination-out";
      const radius = 260;
      const gradient = maskCtx.createRadialGradient(mx, my, 0, mx, my, radius);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.5, "rgba(255,255,255,0.7)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      maskCtx.fillStyle = gradient;
      maskCtx.beginPath();
      maskCtx.arc(mx, my, radius, 0, Math.PI * 2);
      maskCtx.fill();
    }

    ctx.clearRect(0, 0, w, h);
    const zoom = 1 + progressRef.current * 0.16;
    const baseScale = Math.max(w / img.width, h / img.height) * zoom;
    const drawW = img.width * baseScale;
    const drawH = img.height * baseScale;
    const dx = (w - drawW) / 2;
    const dy = (h - drawH) / 2 - progressRef.current * 24;

    ctx.globalCompositeOperation = "source-over";
    ctx.filter = "brightness(1.2) saturate(1.35)";
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.filter = "none";

    // Cyan color-grade tint over the revealed pass
    ctx.globalCompositeOperation = "color";
    ctx.fillStyle = "rgba(56,189,248,0.55)";
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  };

  // Load the photo once.
  useEffect(() => {
    const img = new Image();
    img.src = HERO_IMAGE_SRC;
    img.onload = () => {
      imgRef.current = img;
      setImgLoaded(true);
    };
  }, []);

  // Size canvases to the viewport (with DPR support) and draw the first frame.
  useEffect(() => {
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      [canvasRef.current, revealCanvasRef.current, maskCanvasRef.current].forEach((c) => {
        if (!c) return;
        c.width = window.innerWidth * dpr;
        c.height = window.innerHeight * dpr;
      });
      if (maskCanvasRef.current) {
        const mctx = maskCanvasRef.current.getContext("2d");
        mctx.fillStyle = "black";
        mctx.fillRect(0, 0, maskCanvasRef.current.width, maskCanvasRef.current.height);
      }
      renderFrame(progressRef.current);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imgLoaded]);

  // Scroll-scrub zoom + circle reveal, GSAP-driven.
  useEffect(() => {
    if (!imgLoaded || !containerRef.current) return;
    renderFrame(0);

    if (reduced) return; // static frame only — no scroll-jacking for reduced motion

    const ctx = gsap.context(() => {
      const heroTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          renderFrame(self.progress);
        },
        // Only run the (expensive, per-frame) mouse-reveal canvas while the
        // hero is actually on screen — not for the rest of the site's
        // lifetime. This was pegging the GPU on lower-end laptops.
        onEnter: () => gsap.ticker.add(renderReveal),
        onEnterBack: () => gsap.ticker.add(renderReveal),
        onLeave: () => gsap.ticker.remove(renderReveal),
        onLeaveBack: () => gsap.ticker.remove(renderReveal),
      });

      // onEnter doesn't retroactively fire for a trigger that's already
      // active the moment it's created — which is exactly our case, since
      // the hero is the first thing on screen on page load.
      if (heroTrigger.isActive) gsap.ticker.add(renderReveal);

      gsap.fromTo(
        circleRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
      );

      gsap.to(scrollHintRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200",
          scrub: true,
        },
      });
    }, containerRef);

    const stickyEl = containerRef.current.querySelector(".hero-sticky");
    const onMove = (e) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      mouseRef.current = { x: e.clientX * dpr, y: e.clientY * dpr };
    };
    const onLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    stickyEl?.addEventListener("mousemove", onMove);
    stickyEl?.addEventListener("mouseleave", onLeave);

    return () => {
      ctx.revert();
      gsap.ticker.remove(renderReveal);
      stickyEl?.removeEventListener("mousemove", onMove);
      stickyEl?.removeEventListener("mouseleave", onLeave);
    };
  }, [imgLoaded, reduced]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className={`relative w-full bg-base ${reduced ? "min-h-screen" : "h-[300vh]"}`}
    >
      <div
        className={`hero-sticky relative h-screen w-full overflow-hidden ${
          reduced ? "" : "sticky top-0"
        }`}
      >
        {/* real photo, canvas-rendered so it can be cinematically zoomed on scroll */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <canvas
          ref={maskCanvasRef}
          className="hidden"
          aria-hidden="true"
        />
        <canvas
          ref={revealCanvasRef}
          className="absolute inset-0 z-[2] hidden h-full w-full md:block"
          aria-hidden="true"
        />

        {/* legibility scrim */}
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-base via-base/50 to-base/60" />
        <div className="absolute inset-0 z-[3] bg-gradient-to-r from-base/70 via-transparent to-base/30" />

        {/* giant background wordmark */}
        <div className="absolute inset-0 z-[1] flex items-center justify-center overflow-hidden">
          <h2 className="select-none whitespace-nowrap font-display text-[20vw] font-black leading-none tracking-tighter text-white opacity-[0.05]">
            HUSSAIN
          </h2>
        </div>

        {/* ring accent */}
        <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center">
          <div
            ref={circleRef}
            className="h-[280px] w-[280px] rounded-full border border-cyan-400/25 md:h-[440px] md:w-[440px] lg:h-[560px] lg:w-[560px]"
          />
        </div>

        <FloatingTechIcons />

        {/* scroll hint */}
        {!reduced && (
          <div
            ref={scrollHintRef}
            className="pointer-events-none absolute left-1/2 top-8 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-slate-400"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-4 w-px bg-gradient-to-b from-cyan-400 to-transparent"
            />
          </div>
        )}

        {/* bottom content overlay */}
        <div className="absolute bottom-0 left-0 z-10 w-full px-6 pb-8 md:px-12 md:pb-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              {/* left: identity */}
              <div className="max-w-xl">
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={fadeUp}
                  custom={0}
                  className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 font-mono text-xs text-cyan-300 backdrop-blur-md"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                  </span>
                  available for new opportunities
                </motion.div>

                <motion.h1
                  initial="hidden"
                  animate="show"
                  variants={fadeUp}
                  custom={1}
                  className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
                >
                  Syed Muzaffer{" "}
                  <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-[gradient-shift_6s_ease_infinite]">
                    Hussain
                  </span>
                </motion.h1>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={fadeUp}
                  custom={2}
                  className="mt-4 flex flex-wrap items-center gap-2.5"
                >
                  <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200 sm:text-sm">
                    Full Stack Developer
                  </span>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 sm:text-sm">
                    AI Enthusiast
                  </span>
                </motion.div>

                <motion.p
                  initial="hidden"
                  animate="show"
                  variants={fadeUp}
                  custom={3}
                  className="mt-4 h-6 font-mono text-sm text-slate-300"
                  aria-live="polite"
                >
                  {typed}
                  <span className="ml-0.5 inline-block h-4 w-[2px] -translate-y-0.5 animate-pulse bg-cyan-400 align-middle" />
                </motion.p>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={fadeUp}
                  custom={4}
                  className="mt-3 flex items-center gap-1.5 text-sm text-slate-400"
                >
                  <MapPin size={13} />
                  {CONTACT.location}
                </motion.div>
              </div>

              {/* right: CTAs */}
              <motion.div
                initial="hidden"
                animate="show"
                variants={fadeUp}
                custom={5}
                className="flex shrink-0 flex-row gap-3 md:flex-col md:items-end"
              >
                <MagneticButton
                  href="#projects"
                  className="group flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-blue-500/25 transition-shadow duration-300 hover:shadow-cyan-400/30"
                >
                  View Work
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  className="rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.1]"
                >
                  Get In Touch
                </MagneticButton>
              </motion.div>
            </div>

            {/* bottom row: socials + copyright */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              custom={6}
              className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row"
            >
              <div className="flex items-center gap-5">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={label}
                    className="text-slate-400 transition-colors duration-300 hover:text-cyan-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                &copy; {new Date().getFullYear()} Syed Muzaffer Hussain. All rights reserved.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
