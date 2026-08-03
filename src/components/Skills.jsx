import React from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import SkillBar from "./SkillBar";
import { SKILL_GROUPS } from "../data/skills";
import useScrollReveal from "../hooks/useScrollReveal";

function SkillGroupCard({ group, index }) {
  const { title, Icon, skills } = group;
  return (
    <GlassCard className="h-full p-6 transition-transform duration-300 hover:-translate-y-1 hover:bg-white/[0.05]">
      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ rotate: 12, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-cyan-300"
        >
          <Icon size={20} />
        </motion.div>
        <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      </div>

      <div className="mt-6 space-y-5">
        {skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            Icon={skill.Icon}
            color={skill.color}
            delay={i * 0.1}
          />
        ))}
      </div>
    </GlassCard>
  );
}

export default function Skills() {
  // GSAP ScrollTrigger staggers the four category cards in as a group;
  // the bars inside each card animate independently via framer-motion (SkillBar).
  const gridRef = useScrollReveal({ y: 30, stagger: 0.12, start: "top 80%" });

  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I reach for"
          subtitle="A toolkit built for shipping products end to end, from interface to AI-powered backend."
        />
        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <SkillGroupCard key={group.title} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
