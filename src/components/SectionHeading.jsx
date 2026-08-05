import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeUp}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      <span className="mb-3 inline-block font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-slate-400">{subtitle}</p>}
    </motion.div>
  );
}
