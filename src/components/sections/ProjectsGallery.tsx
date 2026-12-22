"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetailModal } from "@/components/projects/ProjectDetailModal";
import { cn } from "@/lib/utils";

export function ProjectsGallery() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter(
      (project) => project.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-border-subtle bg-bg-secondary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="projects-heading">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title="Selected software engineering work."
            description="Filter across full-stack AI applications, native Android development, computer vision, and programming language tooling. Visual thumbnails are clearly labeled conceptual previews where screenshots are unavailable."
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {projectCategories.map((category) => {
            const isSelected = selectedCategory === category;
            const count =
              category === "All"
                ? projectsData.length
                : projectsData.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isSelected
                    ? "border-accent-blue/50 bg-accent-blue/10 text-accent-blue"
                    : "border-border-subtle bg-bg-card text-text-secondary hover:border-border-strong hover:text-text-primary"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isSelected ? "text-accent-blue" : "text-text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onQuickView={setActiveProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 font-mono text-[11px] text-text-muted">
          Note: Repository and live deployment links will be published here once
          verified public URLs are available.
        </p>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
