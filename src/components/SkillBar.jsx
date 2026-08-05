import React from "react";
import { motion } from "framer-motion";

export default function SkillBar({ name, level, Icon, color, delay = 0 }) {
  return (
    <div className="group/skill">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
          {Icon && (
            <span
              className="flex h-5 w-5 items-center justify-center transition-transform duration-300 group-hover/skill:scale-125"
              style={{
                color,
                filter: "drop-shadow(0 0 0 transparent)",
              }}
            >
              <Icon
                size={16}
                className="transition-[filter] duration-300 group-hover/skill:drop-shadow-[0_0_6px_currentColor]"
              />
            </span>
          )}
          {name}
        </span>
        <span className="font-mono text-xs text-cyan-400">{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.5)]"
        />
      </div>
    </div>
  );
}
