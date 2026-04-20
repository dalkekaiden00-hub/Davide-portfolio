"use client";

import { motion } from "framer-motion";
import { staggerItem } from "@/animations/reveals";

interface SkillBadgeProps {
  name: string;
}

export default function SkillBadge({ name }: SkillBadgeProps) {
  return (
    <motion.span
      variants={staggerItem}
      whileHover={{ scale: 1.05, y: -2 }}
      className="glass inline-block cursor-default rounded-full px-4 py-2 text-sm transition-all hover:text-[#a855f7]"
      style={{ color: "var(--text-secondary)" }}
    >
      {name}
    </motion.span>
  );
}
