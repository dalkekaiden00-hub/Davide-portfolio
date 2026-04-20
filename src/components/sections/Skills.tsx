"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SkillBadge from "@/components/ui/SkillBadge";
import { slideInLeft, staggerContainer } from "@/animations/reveals";
import type { Skill } from "@/types";

interface SkillsProps {
  skills: Skill[];
}

const categoryLabels: Record<Skill["category"], string> = {
  ai: "AI / Machine Learning",
  mlops: "MLOps & Infrastructure",
  cloud: "Cloud Platforms",
  tools: "Tools & Databases",
  languages: "Languages",
};

const categoryAccents: Record<Skill["category"], string> = {
  ai: "from-[#a855f7] to-[#06b6d4]",
  mlops: "from-[#06b6d4] to-[#a855f7]",
  cloud: "from-[#f43f5e] to-[#a855f7]",
  tools: "from-[#a855f7] to-[#f43f5e]",
  languages: "from-[#06b6d4] to-[#f43f5e]",
};

export default function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const categories = Object.keys(categoryLabels) as Skill["category"][];

  return (
    <SectionWrapper id="skills" className="relative">
      <div className="pointer-events-none absolute top-1/2 right-0 h-[400px] w-[400px] rounded-full opacity-15 -translate-y-1/2"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)", filter: "blur(80px)" }} />

      <ScrollReveal variants={slideInLeft}>
        <p className="mb-4 text-xs tracking-[0.3em] text-[#06b6d4] uppercase">
          Layer 2 — The Capabilities
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          <span style={{ color: "var(--text-primary)" }}>What I </span>
          <span className="gradient-text">Work With</span>
        </h2>
      </ScrollReveal>

      <div ref={ref} className="space-y-10">
        {categories.map((category) => {
          const categorySkills = skills.filter((s) => s.category === category);
          if (categorySkills.length === 0) return null;
          return (
            <div key={category}>
              <div className="mb-4 flex items-center gap-3">
                <div className={`h-[2px] w-6 rounded-full bg-gradient-to-r ${categoryAccents[category]}`} />
                <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
                  {categoryLabels[category]}
                </h3>
              </div>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-3"
              >
                {categorySkills.map((skill) => (
                  <SkillBadge key={skill.name} name={skill.name} />
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
