"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Eye, Globe } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { SafeLink } from "@/components/ui/SafeLink";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface ProjectCardProps {
  project: ProjectItem;
  onQuickView: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onQuickView }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card surface-card-interactive group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      {/* Visual header */}
      <button
        type="button"
        onClick={() => onQuickView(project)}
        className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        aria-label={`Quick view details for ${project.title}`}
      >
        <ProjectPreview
          variant={project.previewVariant}
          label={project.previewLabel}
          compact
        />
        <span className="absolute top-3 left-3 rounded-md border border-border-subtle bg-bg-card/90 px-2 py-0.5 font-mono text-[10px] font-medium text-text-secondary backdrop-blur-sm">
          {project.index}
        </span>
      </button>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-accent-blue">
            {project.category}
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold text-text-primary transition-colors group-hover:text-accent-blue">
          <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-muted">
          {project.shortDescription}
        </p>

        {/* Tech badges */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onQuickView(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary transition-colors hover:text-accent-blue"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quick View</span>
            </button>

            <Link
              href={`/projects/${project.slug}/`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-blue transition-opacity hover:opacity-80"
            >
              <span>Full Case</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <SafeLink
                href={project.githubUrl}
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
              </SafeLink>
            ) : null}
            {project.liveUrl ? (
              <SafeLink
                href={project.liveUrl}
                aria-label={`${project.title} live demo`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              </SafeLink>
            ) : null}
            {!project.githubUrl && !project.liveUrl ? (
              <span className="font-mono text-[10px] text-text-muted">
                Links unpublished
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
