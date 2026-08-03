import React from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import Counter from "./Counter";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const STATS = [
  { label: "Projects", value: 5, suffix: "+" },
  { label: "Hackathons", value: 3, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
];

export default function Stats() {
  return (
    <section className="relative px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              variants={fadeUp}
              custom={i}
            >
              <GlassCard className="flex flex-col items-center gap-1 px-4 py-8 text-center transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.05]">
                <p className="font-display text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text sm:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                  {s.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
