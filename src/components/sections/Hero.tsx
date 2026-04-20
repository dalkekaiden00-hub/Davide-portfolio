"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import type { Profile } from "@/types";

interface HeroProps {
  profile: Profile;
}

export default function Hero({ profile }: HeroProps) {
  return (
    <SectionWrapper id="hero" className="relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(244,63,94,0.12) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
      </div>

      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8 flex items-center gap-2"
        >
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#a855f7]" />
          <span className="text-xs tracking-[0.3em] text-[#a855f7] uppercase">
            What&apos;s inside the black box?
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#a855f7]" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mb-4 text-5xl font-bold tracking-tight md:text-7xl"
          style={{ color: "var(--text-primary)" }}
        >
          {profile.name}
        </motion.h1>

        {/* Gradient title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="gradient-text mb-6 text-xl font-semibold md:text-2xl"
        >
          {profile.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mb-12 max-w-md text-base"
          style={{ color: "var(--text-muted)" }}
        >
          {profile.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="mb-16 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3 text-sm font-semibold text-white transition-all"
            style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)", boxShadow: "0 0 30px rgba(168,85,247,0.35)" }}
          >
            <span className="relative z-10">Work with me</span>
            <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="relative z-10">→</motion.span>
          </a>
          <a
            href={profile.resumeUrl}
            className="glass inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition-all"
            style={{ color: "var(--text-secondary)" }}
          >
            View Resume
          </a>
        </motion.div>

        {/* Scroll prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-xs tracking-[0.2em] uppercase" style={{ color: "var(--text-label)" }}>
            Scroll to reveal
          </span>
          <div className="relative h-10 w-5 overflow-hidden rounded-full border" style={{ borderColor: "var(--border-dim)" }}>
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-[1px] bg-gradient-to-b from-[#a855f7] to-[#06b6d4]"
            />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
