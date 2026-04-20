"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { slideInLeft, staggerContainer, staggerItem } from "@/animations/reveals";
import type { Profile } from "@/types";

const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "10M+", label: "Daily Predictions" },
  { value: "3", label: "Cloud Platforms" },
];

interface AboutProps {
  profile: Profile;
}

export default function About({ profile }: AboutProps) {
  return (
    <SectionWrapper id="about" className="relative">
      <div className="pointer-events-none absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)", filter: "blur(80px)" }} />

      <ScrollReveal variants={slideInLeft}>
        <p className="mb-4 text-xs tracking-[0.3em] text-[#a855f7] uppercase">
          Layer 1 — The Surface
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="mb-8 text-3xl font-bold md:text-5xl">
          <span style={{ color: "var(--text-primary)" }}>Who </span>
          <span className="gradient-text">I Am</span>
        </h2>
      </ScrollReveal>

      <ScrollReveal>
        <p className="mb-12 max-w-2xl text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {profile.bio}
        </p>
      </ScrollReveal>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="grid grid-cols-3 gap-4 max-w-lg"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={staggerItem} className="glass rounded-2xl p-5 text-center">
            <div className="gradient-text mb-1 text-3xl font-bold">{stat.value}</div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
