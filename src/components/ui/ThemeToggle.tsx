"use client";

import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      aria-label="Toggle theme"
      className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-dim)] bg-[var(--bg-surface)] shadow-lg backdrop-blur-sm transition-colors"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 30, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="text-lg leading-none"
      >
        {isDark ? "☀" : "☾"}
      </motion.span>
    </motion.button>
  );
}
