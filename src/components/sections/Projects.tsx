"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectModal from "@/components/ui/ProjectModal";
import { slideInLeft, staggerContainer } from "@/animations/reveals";
import type { Project } from "@/types";

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <SectionWrapper id="projects" className="relative">
      {/* Cyan-purple glow */}
      <div
        className="pointer-events-none absolute top-1/2 right-1/4 h-[500px] w-[500px] rounded-full opacity-15 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.25) 0%, rgba(168,85,247,0.15) 50%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <ScrollReveal variants={slideInLeft}>
        <p className="mb-4 text-xs tracking-[0.3em] text-[#06b6d4] uppercase">
          Layer 4 — The Proof
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          <span style={{ color: "var(--text-primary)" }}>What I&apos;ve </span>
          <span className="gradient-text">Built</span>
        </h2>
      </ScrollReveal>

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => setSelected(project)}
          />
        ))}
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </SectionWrapper>
  );
}
