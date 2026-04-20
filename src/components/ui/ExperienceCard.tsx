"use client";

import { motion } from "framer-motion";
import { staggerItem } from "@/animations/reveals";
import type { Experience } from "@/types";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative pl-8 pb-12 last:pb-0"
      style={{ borderLeft: "1px solid var(--border-dim)" }}
    >
      {/* Timeline dot */}
      <div className="absolute -left-[5px] top-0 h-[10px] w-[10px] rounded-full bg-gradient-to-br from-[#a855f7] to-[#06b6d4]"
        style={{ boxShadow: "0 0 12px rgba(168,85,247,0.6)" }} />

      {/* Gradient line on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#a855f7]/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
        <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
          {experience.role}
        </h3>
        <span className="gradient-text text-sm font-medium">{experience.company}</span>
      </div>
      <p className="mb-3 text-sm" style={{ color: "var(--text-faint)" }}>{experience.period}</p>
      <p className="mb-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {experience.description}
      </p>
      <ul className="space-y-2">
        {experience.highlights.map((highlight, i) => (
          <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#a855f7] to-[#06b6d4]" />
            {highlight}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
