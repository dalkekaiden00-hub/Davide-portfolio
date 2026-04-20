"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import ProjectIllustration from "@/components/ui/ProjectIllustration";
import type { Project } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const tabs = ["Overview", "Challenges", "Workflow", "Results"] as const;
type Tab = (typeof tabs)[number];

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setActiveTab("Overview");
    setDrawerOpen(false);
  }, [project?.id]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = project ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl"
          />

          {/* Modal — screenshot fills the entire frame */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-3 z-50 overflow-hidden rounded-2xl border md:inset-5"
            style={{ borderColor: "var(--border-dim)" }}
          >
            {/* ── Full-size screenshot / illustration ── */}
            <div
              className="absolute inset-0"
              style={{ background: "var(--bg-screenshot)" }}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized={project.image.endsWith(".gif")}
                  priority
                  className="object-contain object-center"
                  sizes="100vw"
                />
              ) : (
                <ProjectIllustration id={project.illustrationId} />
              )}
            </div>

            {/* Gradient top line */}
            <div className="absolute top-0 inset-x-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#a855f7] to-transparent" />

            {/* ── Top header overlay ─────────────────── */}
            <div className="absolute top-0 inset-x-0 z-20 flex items-start justify-between bg-gradient-to-b from-black/80 via-black/40 to-transparent px-5 pb-10 pt-4 md:px-7">
              <div className="flex flex-col gap-1">
                <h2 className="text-base font-semibold text-white drop-shadow md:text-lg">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {[project.detail.role, project.detail.duration, project.detail.team].map((v, i) => (
                    <span key={i} className="text-xs text-white/60">
                      {i > 0 && <span className="mr-2 opacity-40">·</span>}
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Tags — desktop only */}
                <div className="hidden flex-wrap gap-2 md:flex">
                  {project.tags.map((tag) => (
                    <span key={tag}
                      className="rounded-full bg-purple-500/20 px-3 py-1 text-xs text-[#a855f7] ring-1 ring-purple-500/30 backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                {/* Close */}
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-sm text-white/70 backdrop-blur-sm transition-all hover:border-white/40 hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* ── Bottom drawer ──────────────────────── */}
            <div className="absolute bottom-0 inset-x-0 z-20">
              {/* Pull-tab / toggle bar */}
              <button
                onClick={() => setDrawerOpen((o) => !o)}
                className="flex w-full items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-5 py-3 md:px-7"
              >
                {/* Tabs row */}
                <div className="flex gap-1">
                  {tabs.map((tab) => (
                    <span
                      key={tab}
                      onClick={(e) => { e.stopPropagation(); setActiveTab(tab); setDrawerOpen(true); }}
                      className={`relative px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        activeTab === tab ? "text-white" : "text-white/40 hover:text-white/70"
                      }`}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div
                          layoutId="tab-line"
                          className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#a855f7] to-[#06b6d4]"
                        />
                      )}
                    </span>
                  ))}
                </div>

                {/* Chevron */}
                <motion.span
                  animate={{ rotate: drawerOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-white/50 text-lg leading-none"
                >
                  ⌃
                </motion.span>
              </button>

              {/* Expandable content panel */}
              <AnimatePresence initial={false}>
                {drawerOpen && (
                  <motion.div
                    key="drawer"
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      className="max-h-[45vh] overflow-y-auto px-5 pb-4 pt-3 backdrop-blur-xl md:px-7"
                      style={{ background: "color-mix(in srgb, var(--bg-modal) 95%, transparent)" }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                        >
                          {activeTab === "Overview"   && <OverviewTab project={project} />}
                          {activeTab === "Challenges" && <ChallengesTab challenges={project.detail.challenges} />}
                          {activeTab === "Workflow"   && <WorkflowTab workflow={project.detail.workflow} />}
                          {activeTab === "Results"    && <ResultsTab results={project.detail.results} />}
                        </motion.div>
                      </AnimatePresence>

                      {/* Footer links inside drawer */}
                      {(project.liveUrl || project.repoUrl) && (
                        <div
                          className="mt-4 flex gap-3 border-t pt-3"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a855f7] to-[#06b6d4] px-5 py-2 text-sm font-semibold text-white">
                              Live Demo ↗
                            </a>
                          )}
                          {project.repoUrl && (
                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm transition-colors hover:text-white"
                              style={{ borderColor: "var(--border-dim)", color: "var(--text-secondary)" }}>
                              GitHub ↗
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ── Tab content ──────────────────────────────────────── */

function OverviewTab({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <div>
        <Label text="About this project" />
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {project.detail.overview}
        </p>
      </div>
      <div>
        <Label text="Tech stack" />
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag}
              className="rounded-lg border px-3 py-1.5 text-sm"
              style={{ borderColor: "var(--border-dim)", background: "var(--glass-bg)", color: "var(--text-secondary)" }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChallengesTab({ challenges }: { challenges: string[] }) {
  return (
    <div className="space-y-3">
      <Label text={`${challenges.length} challenges solved`} />
      {challenges.map((c, i) => {
        const [problem, ...rest] = c.split(" — ");
        const solution = rest.join(" — ");
        return (
          <div key={i}
            className="rounded-xl border p-4"
            style={{ borderColor: "var(--border-subtle)", background: "var(--glass-bg)" }}
          >
            <div className="mb-2 flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#f43f5e]/30 bg-[#f43f5e]/10 text-xs font-bold text-[#f43f5e]">
                {i + 1}
              </span>
              <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{problem}</p>
            </div>
            {solution && (
              <div className="ml-9 flex gap-2">
                <span className="mt-0.5 text-xs text-[#4ade80]">→</span>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>{solution}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function WorkflowTab({ workflow }: { workflow: string[] }) {
  return (
    <div>
      <Label text="Step-by-step architecture" />
      <div className="relative space-y-0">
        <div className="absolute left-[19px] top-5 bottom-5 w-[1px] bg-gradient-to-b from-[#a855f7] via-[#06b6d4] to-transparent opacity-25" />
        {workflow.map((step, i) => (
          <div key={i} className="flex gap-4 pb-4 last:pb-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 text-sm font-bold text-[#06b6d4]">
              {i + 1}
            </div>
            <p className="flex-1 pt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsTab({ results }: { results: string[] }) {
  return (
    <div className="space-y-3">
      <Label text="Measured impact" />
      {results.map((r, i) => (
        <div key={i} className="flex items-start gap-4 rounded-xl border border-[#4ade80]/10 bg-[#4ade80]/[0.03] p-4">
          <span className="mt-0.5 text-lg text-[#4ade80]">↑</span>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{r}</p>
        </div>
      ))}
    </div>
  );
}

function Label({ text }: { text: string }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>{text}</p>
  );
}
