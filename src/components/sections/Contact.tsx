"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { slideInLeft, fadeUp } from "@/animations/reveals";
import type { Contact as ContactType } from "@/types";

interface ContactProps {
  contact: ContactType;
}

export default function Contact({ contact }: ContactProps) {
  return (
    <SectionWrapper id="contact" className="relative">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, rgba(6,182,212,0.1) 40%, transparent 70%)", filter: "blur(60px)" }}
        />
      </div>

      <ScrollReveal variants={slideInLeft}>
        <p className="mb-4 text-xs tracking-[0.3em] text-[#a855f7] uppercase">
          Layer 5 — The Connection
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="mb-4 text-3xl font-bold md:text-5xl">
          <span className="gradient-text">{contact.headline}</span>
        </h2>
      </ScrollReveal>

      <ScrollReveal>
        <p className="mb-10 text-base" style={{ color: "var(--text-muted)" }}>{contact.subtext}</p>
      </ScrollReveal>

      {/* Black Box payoff */}
      <ScrollReveal variants={fadeUp}>
        <div
          className="mb-12 overflow-hidden rounded-2xl border"
          style={{
            borderColor: "var(--border-subtle)",
            background: "linear-gradient(135deg, rgba(168,85,247,0.08) 0%, rgba(6,182,212,0.05) 100%)",
          }}
        >
          <div className="p-8 text-center">
            <div className="mx-auto mb-6 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#a855f7] to-transparent" />
            <p className="text-lg leading-relaxed md:text-xl" style={{ color: "var(--text-secondary)" }}>
              You&apos;ve just opened the black box.
            </p>
            <p className="mt-2 text-lg font-semibold md:text-xl">
              <span className="gradient-text">Now imagine what I can build for you.</span>
            </p>
            <div className="mx-auto mt-6 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent" />
          </div>
        </div>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <div className="flex flex-col items-center gap-6">
          <a
            href={`mailto:${contact.email}`}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-4 text-base font-semibold text-white transition-all"
            style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)", boxShadow: "0 0 40px rgba(168,85,247,0.4)" }}
          >
            Get In Touch
            <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
          </a>

          <div className="flex gap-6">
            {contact.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors hover:text-[#a855f7]"
                style={{ color: "var(--text-faint)" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
