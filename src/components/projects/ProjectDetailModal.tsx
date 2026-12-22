"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Globe, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { SafeLink } from "@/components/ui/SafeLink";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Dialog panel */}
          <motion.div
            ref={dialogRef}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.98 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-strong bg-bg-secondary"
            style={{ boxShadow: "var(--shadow-modal)" }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-bg-card/90 text-text-primary backdrop-blur-sm transition-colors hover:border-accent-blue hover:text-accent-blue"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <ProjectPreview
              variant={project.previewVariant}
              label={project.previewLabel}
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.12em] uppercase text-accent-blue">
                  {project.index} · {project.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-semibold text-text-primary sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                {project.fullDescription}
              </p>

              {/* Technologies */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-bg-card px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border-subtle bg-bg-card p-5">
                  <h4 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-text-muted">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-bg-card p-5">
                  <h4 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-accent-blue">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Technical implementation */}
              <div className="mt-7">
                <h4 className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-text-muted">
                  Technical Implementation
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.implementation.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer actions */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <SafeLink
                      href={project.githubUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-bg-card px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent-blue hover:text-accent-blue"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </SafeLink>
                  ) : null}
                  {project.liveUrl ? (
                    <SafeLink
                      href={project.liveUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-bg-card px-3.5 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-accent-blue hover:text-accent-blue"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </SafeLink>
                  ) : null}
                  {!project.githubUrl && !project.liveUrl ? (
                    <span className="font-mono text-[11px] text-text-muted">
                      Repository &amp; live demo URLs are not publicly listed.
                    </span>
                  ) : null}
                </div>

                <Link
                  href={`/projects/${project.slug}/`}
                  onClick={onClose}
                  className="accent-button inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                >
                  <span>Open Dedicated Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
