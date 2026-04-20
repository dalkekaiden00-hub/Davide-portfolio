"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { staggerItem } from "@/animations/reveals";
import ProjectIllustration from "@/components/ui/ProjectIllustration";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const [angle, setAngle] = useState(0);
  const [hovered, setHovered] = useState(false);
  const rafRef = useRef<number>(0);
  const angleRef = useRef(0);

  useEffect(() => {
    if (hovered) {
      cancelAnimationFrame(rafRef.current);
      return;
    }
    const spin = () => {
      angleRef.current = (angleRef.current + 0.6) % 360;
      setAngle(angleRef.current);
      rafRef.current = requestAnimationFrame(spin);
    };
    rafRef.current = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(rafRef.current);
  }, [hovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const deg =
      Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 90;
    angleRef.current = deg;
    setAngle(deg);
  };

  return (
    <motion.div
      variants={staggerItem}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className="group relative h-full cursor-pointer rounded-2xl p-[1px]"
    >
      {/* Moving border light */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: `conic-gradient(from ${angle}deg, transparent 0%, transparent 30%, #a855f7 44%, #06b6d4 50%, #a855f7 56%, transparent 70%, transparent 100%)`,
          opacity: hovered ? 1 : 0.45,
        }}
      />

      {/* Card inner */}
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[15px] transition-colors"
        style={{ background: "var(--bg-surface)" }}
      >
        {/* Screenshot / Illustration */}
        <div className="relative h-48 w-full shrink-0 overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized={project.image.endsWith(".gif")}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <ProjectIllustration id={project.illustrationId} />
          )}

          {/* Dark gradient fade at bottom */}
          <div
            className="absolute inset-x-0 bottom-0 h-16"
            style={{ background: "linear-gradient(to top, var(--bg-surface), transparent)" }}
          />

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
          >
            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white">
              View Case Study →
            </span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3
            className="mb-2 text-base font-semibold leading-snug"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h3>
          <p
            className="mb-4 flex-1 text-sm leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-3 py-1 text-xs"
                style={{
                  background: "var(--glass-bg)",
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
