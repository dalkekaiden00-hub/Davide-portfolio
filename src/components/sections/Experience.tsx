"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ExperienceCard from "@/components/ui/ExperienceCard";
import { slideInLeft, staggerContainer } from "@/animations/reveals";
import type { Experience as ExperienceType } from "@/types";

interface ExperienceProps {
  experience: ExperienceType[];
}

export default function Experience({ experience }: ExperienceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <SectionWrapper id="experience" className="relative">
      <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, rgba(244,63,94,0.3) 0%, transparent 70%)", filter: "blur(80px)" }} />

      <ScrollReveal variants={slideInLeft}>
        <p className="mb-4 text-xs tracking-[0.3em] text-[#f43f5e] uppercase">
          Layer 3 — The Experience
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          <span style={{ color: "var(--text-primary)" }}>Where I&apos;ve </span>
          <span className="gradient-text-warm">Built</span>
        </h2>
      </ScrollReveal>

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {experience.map((exp) => (
          <ExperienceCard key={exp.id} experience={exp} />
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
