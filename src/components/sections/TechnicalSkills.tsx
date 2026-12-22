"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Brain,
  Code2,
  Cpu,
  Layout,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import {
  skillCategories,
  type SkillIconKey,
} from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const iconMap: Record<SkillIconKey, typeof Server> = {
  server: Server,
  layout: Layout,
  smartphone: Smartphone,
  brain: Brain,
  code: Code2,
  cpu: Cpu,
  wrench: Wrench,
};

export function TechnicalSkills() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    activeCategoryId === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategoryId);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-border-subtle bg-bg-secondary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div id="skills-heading">
            <SectionHeading
              index="05"
              eyebrow="Technical Ecosystem"
              title="Tools, languages & engineering foundations."
              description="Organized by discipline across full-stack web, mobile, AI/computer vision, core CS, and daily development practices."
            />
          </div>
        </Reveal>

        {/* Interactive category filter */}
        <div
          role="tablist"
          aria-label="Filter technical skill categories"
          className="mt-10 flex flex-wrap gap-2"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategoryId === "all"}
            onClick={() => setActiveCategoryId("all")}
            className={cn(
              "rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
              activeCategoryId === "all"
                ? "border-accent-blue/50 bg-accent-blue/10 text-accent-blue"
                : "border-border-subtle bg-bg-card text-text-secondary hover:border-border-strong hover:text-text-primary"
            )}
          >
            All Categories
          </button>

          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon];
            const isSelected = activeCategoryId === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategoryId(category.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isSelected
                    ? "border-accent-blue/50 bg-accent-blue/10 text-accent-blue"
                    : "border-border-subtle bg-bg-card text-text-secondary hover:border-border-strong hover:text-text-primary"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{category.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive ecosystem cards */}
        <motion.div
          layout={!prefersReducedMotion}
          className={cn(
            "mt-10 grid gap-5",
            activeCategoryId === "all"
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "max-w-3xl grid-cols-1"
          )}
        >
          {visibleCategories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.article
                key={category.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "surface-card surface-card-interactive flex h-full flex-col rounded-2xl p-6",
                  category.id === "tools" &&
                    activeCategoryId === "all" &&
                    "lg:col-span-3"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-accent-blue/10 text-accent-blue">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-text-primary sm:text-lg">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted">
                        {category.skills.length} listed
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-text-muted sm:text-sm">
                  {category.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-border-accent hover:text-text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
