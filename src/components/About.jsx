import React from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const STATS = [
  { label: "Focus", value: "Full Stack" },
  { label: "Curiosity", value: "Applied AI" },
  { label: "Approach", value: "Ship Fast" },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title="A developer who likes finishing things" />

        <div className="grid gap-8 md:grid-cols-5">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="md:col-span-3"
          >
            <GlassCard className="h-full p-8 sm:p-10">
              <p className="text-lg leading-relaxed text-slate-300">
                I'm Syed, a full stack developer based in Bengaluru who enjoys
                taking a product from a blank repo to something real people
                rely on. I care about the parts most people skip — load
                times, empty states, the small interactions that make
                software feel considered rather than assembled.
              </p>
              <p className="mt-5 leading-relaxed text-slate-400">
                Lately I've been pulled toward AI — not as a buzzword, but as
                a genuinely useful tool for building systems that reason,
                monitor, and protect. That's what led to Rakshak AI, a
                scam-detection platform I built to help people spot fraud
                before it costs them. Whether it's a luxury e-commerce
                storefront or an AI safety tool, I like matching the
                engineering to what the product actually needs.
              </p>
            </GlassCard>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-2 md:grid-cols-1">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                variants={fadeUp}
                custom={i + 1}
              >
                <GlassCard className="p-6 hover:bg-white/[0.05]">
                  <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                    {s.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold text-white">
                    {s.value}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
